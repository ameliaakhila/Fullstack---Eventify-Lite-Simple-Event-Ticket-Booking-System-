import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BookingForm from '../components/BookingForm'
import EventForm from '../components/EventForm'
import { getErrorMessage } from '../services/api'
import { deleteEvent, getEventById, updateEvent } from '../services/eventService'
import { createTicket } from '../services/ticketService'

const formatDate = (dateValue) =>
  new Date(dateValue).toLocaleString(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  })

function EventDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const loadEvent = async () => {
    try {
      setLoading(true)
      const data = await getEventById(id)
      setEvent(data)
      setMessage({ type: '', text: '' })
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEvent()
  }, [id])

  const handleBooking = async (payload) => {
    try {
      setIsSubmitting(true)
      await createTicket(payload)
      await loadEvent()
      setMessage({ type: 'success', text: 'Ticket booked successfully.' })
      return true
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateEvent = async (payload) => {
    try {
      setIsUpdating(true)
      setMessage({ type: '', text: '' })
      await updateEvent(id, payload)
      await loadEvent()
      setIsEditMode(false)
      setMessage({ type: 'success', text: 'Event updated successfully.' })
      return true
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      return false
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteEvent = async () => {
    if (!event) {
      return
    }

    const confirmed = window.confirm(
      `Delete event \"${event.title}\"? All linked tickets will also be removed.`,
    )

    if (!confirmed) {
      return
    }

    try {
      setIsDeleting(true)
      setMessage({ type: '', text: '' })
      await deleteEvent(id)
      navigate('/', { replace: true })
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
    } finally {
      setIsDeleting(false)
    }
  }

  if (loading) {
    return <p className="card">Loading event detail...</p>
  }

  if (!event) {
    return <p className="card error">Event not found.</p>
  }

  return (
    <section className="page detail-layout">
      <article className="card detail-card">
        <h1>{event.title}</h1>
        <p className="muted">{event.description}</p>
        <dl className="detail-meta">
          <div>
            <dt>Date</dt>
            <dd>{formatDate(event.date)}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{event.location}</dd>
          </div>
          <div>
            <dt>Remaining Quota</dt>
            <dd>{event.quota}</dd>
          </div>
          <div>
            <dt>Tickets Sold</dt>
            <dd>{event.tickets_sold}</dd>
          </div>
        </dl>

        <div className="detail-actions">
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setIsEditMode((prev) => !prev)}
            disabled={isUpdating || isDeleting}
          >
            {isEditMode ? 'Cancel Edit' : 'Edit Event'}
          </button>
          <button className="button button--danger" type="button" onClick={handleDeleteEvent} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete Event'}
          </button>
        </div>

        {message.text && <p className={message.type === 'error' ? 'error' : 'success'}>{message.text}</p>}
      </article>

      <div className="detail-side">
        <BookingForm eventId={Number(id)} onSubmit={handleBooking} isSubmitting={isSubmitting} />
        {isEditMode && (
          <EventForm
            onSubmit={handleUpdateEvent}
            isSubmitting={isUpdating}
            initialValues={event}
            formTitle="Update Event"
            submitLabel="Update Event"
            submittingLabel="Updating..."
            resetOnSuccess={false}
          />
        )}
      </div>
    </section>
  )
}

export default EventDetailPage
