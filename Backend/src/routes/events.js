import express from 'express'
import pool from '../db.js'

const router = express.Router()

router.get('/', async (_req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY date ASC')
    res.json(result.rows)
  } catch (error) {
    next(error)
  }
})

router.get('/stats', async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        e.id,
        e.title,
        COALESCE(SUM(t.quantity), 0) AS tickets_sold
      FROM events e
      LEFT JOIN tickets t ON t.event_id = e.id
      GROUP BY e.id, e.title
      ORDER BY tickets_sold DESC, e.id ASC
    `)

    if (result.rows.length === 0) {
      return res.json({
        mostBookedEvent: null,
        leastBookedEvent: null,
      })
    }

    res.json({
      mostBookedEvent: result.rows[0],
      leastBookedEvent: result.rows[result.rows.length - 1],
    })
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const eventResult = await pool.query('SELECT * FROM events WHERE id = $1', [id])

    if (eventResult.rowCount === 0) {
      return res.status(404).json({ message: 'Event not found.' })
    }

    const soldResult = await pool.query(
      'SELECT COALESCE(SUM(quantity), 0) AS tickets_sold FROM tickets WHERE event_id = $1',
      [id],
    )

    const event = eventResult.rows[0]
    event.tickets_sold = Number(soldResult.rows[0].tickets_sold)

    res.json(event)
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { title, description, date, location, quota } = req.body

    if (!title || !description || !date || !location || quota === undefined) {
      return res.status(400).json({ message: 'All event fields are required.' })
    }

    const parsedQuota = Number(quota)
    const eventDate = new Date(date)

    if (Number.isNaN(parsedQuota) || parsedQuota < 0) {
      return res.status(400).json({ message: 'Quota must be a non-negative number.' })
    }

    if (Number.isNaN(eventDate.getTime())) {
      return res.status(400).json({ message: 'Invalid event date.' })
    }

    const result = await pool.query(
      `
        INSERT INTO events (title, description, date, location, quota)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `,
      [title.trim(), description.trim(), eventDate.toISOString(), location.trim(), parsedQuota],
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    next(error)
  }
})

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, description, date, location, quota } = req.body

    const existing = await pool.query('SELECT * FROM events WHERE id = $1', [id])
    if (existing.rowCount === 0) {
      return res.status(404).json({ message: 'Event not found.' })
    }

    const current = existing.rows[0]

    const nextTitle = title ?? current.title
    const nextDescription = description ?? current.description
    const nextDate = date ?? current.date
    const nextLocation = location ?? current.location
    const nextQuota = quota ?? current.quota

    const parsedQuota = Number(nextQuota)
    const eventDate = new Date(nextDate)

    if (Number.isNaN(parsedQuota) || parsedQuota < 0) {
      return res.status(400).json({ message: 'Quota must be a non-negative number.' })
    }

    if (Number.isNaN(eventDate.getTime())) {
      return res.status(400).json({ message: 'Invalid event date.' })
    }

    const result = await pool.query(
      `
        UPDATE events
        SET title = $1, description = $2, date = $3, location = $4, quota = $5
        WHERE id = $6
        RETURNING *
      `,
      [nextTitle.trim(), nextDescription.trim(), eventDate.toISOString(), nextLocation.trim(), parsedQuota, id],
    )

    res.json(result.rows[0])
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const result = await pool.query('DELETE FROM events WHERE id = $1 RETURNING *', [id])

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Event not found.' })
    }

    res.json({ message: 'Event deleted successfully.' })
  } catch (error) {
    next(error)
  }
})

export default router
