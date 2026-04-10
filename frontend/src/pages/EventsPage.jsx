import { useEffect, useState } from 'react'
import EventCard from '../components/EventCard'
import { getErrorMessage } from '../services/api'
import { deleteEvent, getEvents, getEventStats } from '../services/eventService'

function EventsPage() {
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState({ mostBookedEvent: null, leastBookedEvent: null })
  const [loading, setLoading] = useState(true)
  const [deletingEventId, setDeletingEventId] = useState(null)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const refreshData = async () => {
    const [eventData, statsData] = await Promise.all([getEvents(), getEventStats()])
    setEvents(eventData)
    setStats(statsData)
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        await refreshData()
      } catch (loadError) {
        setError(getErrorMessage(loadError))
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleDeleteEvent = async (event) => {
    const confirmed = window.confirm(
      `Delete event \"${event.title}\"? All linked tickets will also be removed.`,
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingEventId(event.id)
      setError('')
      setSuccessMessage('')
      await deleteEvent(event.id)
      await refreshData()
      setSuccessMessage(`Event \"${event.title}\" deleted successfully.`)
    } catch (deleteError) {
      setError(getErrorMessage(deleteError))
    } finally {
      setDeletingEventId(null)
    }
  }

  if (loading) {
    return <p className="card">Loading events...</p>
  }

  if (error) {
    return <p className="card error">{error}</p>
  }

  return (
    <section className="page">
      <header className="page__head">
        <h1>Event List</h1>
        <p>Choose an event, open the details page, and book your ticket in just a few steps.</p>
      </header>

      {successMessage && <p className="card success">{successMessage}</p>}

      <div className="stats-grid">
        <article className="card stat-card">
          <h3>Most Booked Event</h3>
          <p>{stats.mostBookedEvent?.title || 'No bookings yet'}</p>
        </article>
        <article className="card stat-card">
          <h3>Least Booked Event</h3>
          <p>{stats.leastBookedEvent?.title || 'No bookings yet'}</p>
        </article>
      </div>

      {events.length === 0 ? (
        <p className="card empty">No events available. Create a new event from the menu.</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={handleDeleteEvent}
              isDeleting={deletingEventId === event.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default EventsPage
