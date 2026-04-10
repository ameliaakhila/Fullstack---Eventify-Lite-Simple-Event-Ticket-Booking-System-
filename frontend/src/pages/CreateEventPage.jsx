import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EventForm from '../components/EventForm'
import { getErrorMessage } from '../services/api'
import { createEvent } from '../services/eventService'

function CreateEventPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleCreateEvent = async (payload) => {
    try {
      setIsSubmitting(true)
      setMessage({ type: '', text: '' })
      const createdEvent = await createEvent(payload)
      setMessage({ type: 'success', text: 'Event created successfully.' })
      navigate(`/events/${createdEvent.id}`)
      return true
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page">
      <header className="page__head">
        <h1>Create Event</h1>
        <p>Fill in the event information below, then save it to publish in the event list.</p>
      </header>

      {message.text && <p className={message.type === 'error' ? 'card error' : 'card success'}>{message.text}</p>}
      <EventForm onSubmit={handleCreateEvent} isSubmitting={isSubmitting} />
    </section>
  )
}

export default CreateEventPage
