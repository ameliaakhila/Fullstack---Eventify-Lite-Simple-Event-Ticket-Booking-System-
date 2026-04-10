import { useEffect, useState } from 'react'
import TicketTable from '../components/TicketTable'
import { getErrorMessage } from '../services/api'
import { getEvents } from '../services/eventService'
import { deleteTicket, getTickets, updateTicket } from '../services/ticketService'

function TicketsPage() {
  const [events, setEvents] = useState([])
  const [tickets, setTickets] = useState([])
  const [selectedEventId, setSelectedEventId] = useState('')
  const [loading, setLoading] = useState(true)
  const [updatingTicketId, setUpdatingTicketId] = useState(null)
  const [deletingTicketId, setDeletingTicketId] = useState(null)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const refreshTickets = async (eventId) => {
    const ticketData = await getTickets(eventId || undefined)
    setTickets(ticketData)
  }

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const eventData = await getEvents()
        setEvents(eventData)
      } catch (loadError) {
        setError(getErrorMessage(loadError))
      }
    }

    loadEvents()
  }, [])

  useEffect(() => {
    const loadTicketsByFilter = async () => {
      try {
        setLoading(true)
        setError('')
        await refreshTickets(selectedEventId)
      } catch (loadError) {
        setError(getErrorMessage(loadError))
      } finally {
        setLoading(false)
      }
    }

    loadTicketsByFilter()
  }, [selectedEventId])

  const handleUpdateTicket = async (ticketId, payload) => {
    try {
      setUpdatingTicketId(ticketId)
      setError('')
      setSuccessMessage('')
      await updateTicket(ticketId, payload)
      await refreshTickets(selectedEventId)
      setSuccessMessage('Ticket updated successfully.')
      return true
    } catch (updateError) {
      setError(getErrorMessage(updateError))
      return false
    } finally {
      setUpdatingTicketId(null)
    }
  }

  const handleDeleteTicket = async (ticket) => {
    const confirmed = window.confirm(
      `Delete ticket #${ticket.id} for ${ticket.name}? Quota will be returned to the event.`,
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingTicketId(ticket.id)
      setError('')
      setSuccessMessage('')
      await deleteTicket(ticket.id)
      await refreshTickets(selectedEventId)
      setSuccessMessage('Ticket deleted successfully.')
    } catch (deleteError) {
      setError(getErrorMessage(deleteError))
    } finally {
      setDeletingTicketId(null)
    }
  }

  return (
    <section className="page">
      <header className="page__head">
        <h1>Ticket List</h1>
        <p>View all ticket bookings or filter by event to make the list easier to read.</p>
      </header>

      <div className="card filter-row">
        <label>
          Filter by Event
          <select value={selectedEventId} onChange={(event) => setSelectedEventId(event.target.value)}>
            <option value="">All Events</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {successMessage && <p className="card success">{successMessage}</p>}
      {error && <p className="card error">{error}</p>}
      {loading ? (
        <p className="card">Loading tickets...</p>
      ) : (
        <TicketTable
          tickets={tickets}
          onUpdate={handleUpdateTicket}
          onDelete={handleDeleteTicket}
          updatingTicketId={updatingTicketId}
          deletingTicketId={deletingTicketId}
        />
      )}
    </section>
  )
}

export default TicketsPage
