import cors from 'cors'
import express from 'express'
import eventsRouter from './routes/events.js'
import ticketsRouter from './routes/tickets.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ message: 'Eventify Lite API is running.' })
})

app.use('/events', eventsRouter)
app.use('/tickets', ticketsRouter)

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` })
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ message: 'Internal server error.' })
})

export default app
