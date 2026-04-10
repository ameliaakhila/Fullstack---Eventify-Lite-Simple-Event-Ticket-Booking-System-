import express from 'express'
import pool from '../db.js'

const router = express.Router()

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ticketSelectQuery = `
  SELECT t.*, e.title AS event_title, e.date AS event_date, e.location AS event_location
  FROM tickets t
  JOIN events e ON e.id = t.event_id
`

router.get('/', async (req, res, next) => {
  try {
    const { eventId } = req.query

    if (eventId) {
      const result = await pool.query(
        `
          ${ticketSelectQuery}
          WHERE t.event_id = $1
          ORDER BY t.created_at DESC
        `,
        [eventId],
      )
      return res.json(result.rows)
    }

    const result = await pool.query(`${ticketSelectQuery} ORDER BY t.created_at DESC`)

    res.json(result.rows)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const result = await pool.query(`${ticketSelectQuery} WHERE t.id = $1`, [id])

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Ticket not found.' })
    }

    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  const client = await pool.connect()

  try {
    const { event_id, name, email, quantity } = req.body

    if (!event_id || !name || !email || quantity === undefined) {
      return res.status(400).json({ message: 'All ticket fields are required.' })
    }

    const parsedQuantity = Number(quantity)
    if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
      return res.status(400).json({ message: 'Quantity must be a number greater than 0.' })
    }

    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: 'Invalid email format.' })
    }

    await client.query('BEGIN')

    const eventResult = await client.query(
      'SELECT id, title, date, quota FROM events WHERE id = $1 FOR UPDATE',
      [event_id],
    )

    if (eventResult.rowCount === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Event not found.' })
    }

    const event = eventResult.rows[0]

    if (new Date(event.date).getTime() < Date.now()) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Cannot book ticket. Event has expired.' })
    }

    if (event.quota < parsedQuantity) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Cannot book ticket. Insufficient quota.' })
    }

    const ticketResult = await client.query(
      `
        INSERT INTO tickets (event_id, name, email, quantity)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
      [event_id, name.trim(), email.trim().toLowerCase(), parsedQuantity],
    )

    await client.query('UPDATE events SET quota = quota - $1 WHERE id = $2', [parsedQuantity, event_id])

    await client.query('COMMIT')

    res.status(201).json(ticketResult.rows[0])
  } catch (error) {
    await client.query('ROLLBACK')
    next(error)
  } finally {
    client.release()
  }
})

router.put('/:id', async (req, res, next) => {
  const client = await pool.connect()

  try {
    const { id } = req.params
    const { name, email, quantity } = req.body

    if (name === undefined && email === undefined && quantity === undefined) {
      return res.status(400).json({ message: 'At least one field is required for update.' })
    }

    await client.query('BEGIN')

    const ticketResult = await client.query(
      `
        SELECT t.id, t.event_id, t.name, t.email, t.quantity, e.date, e.quota
        FROM tickets t
        JOIN events e ON e.id = t.event_id
        WHERE t.id = $1
        FOR UPDATE
      `,
      [id],
    )

    if (ticketResult.rowCount === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Ticket not found.' })
    }

    const currentTicket = ticketResult.rows[0]

    const nextName = name ?? currentTicket.name
    const nextEmail = email ?? currentTicket.email
    const nextQuantity = quantity ?? currentTicket.quantity
    const parsedQuantity = Number(nextQuantity)

    if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Quantity must be a number greater than 0.' })
    }

    if (!emailPattern.test(String(nextEmail))) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Invalid email format.' })
    }

    if (new Date(currentTicket.date).getTime() < Date.now()) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Cannot update ticket. Event has expired.' })
    }

    const quantityDelta = parsedQuantity - currentTicket.quantity
    if (quantityDelta > 0 && currentTicket.quota < quantityDelta) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Cannot update ticket. Insufficient quota.' })
    }

    await client.query(
      `
        UPDATE tickets
        SET name = $1, email = $2, quantity = $3
        WHERE id = $4
      `,
      [String(nextName).trim(), String(nextEmail).trim().toLowerCase(), parsedQuantity, id],
    )

    if (quantityDelta !== 0) {
      await client.query('UPDATE events SET quota = quota - $1 WHERE id = $2', [quantityDelta, currentTicket.event_id])
    }

    const updatedResult = await client.query(`${ticketSelectQuery} WHERE t.id = $1`, [id])

    await client.query('COMMIT')
    res.json(updatedResult.rows[0])
  } catch (error) {
    await client.query('ROLLBACK')
    next(error)
  } finally {
    client.release()
  }
})

router.delete('/:id', async (req, res, next) => {
  const client = await pool.connect()

  try {
    const { id } = req.params

    await client.query('BEGIN')

    const ticketResult = await client.query(
      'SELECT id, event_id, quantity FROM tickets WHERE id = $1 FOR UPDATE',
      [id],
    )

    if (ticketResult.rowCount === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Ticket not found.' })
    }

    const ticket = ticketResult.rows[0]

    await client.query('DELETE FROM tickets WHERE id = $1', [id])
    await client.query('UPDATE events SET quota = quota + $1 WHERE id = $2', [ticket.quantity, ticket.event_id])

    await client.query('COMMIT')
    res.json({ message: 'Ticket deleted successfully.' })
  } catch (error) {
    await client.query('ROLLBACK')
    next(error)
  } finally {
    client.release()
  }
})

export default router
