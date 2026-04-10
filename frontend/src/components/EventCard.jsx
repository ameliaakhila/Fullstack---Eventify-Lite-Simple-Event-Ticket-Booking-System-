import { Link } from 'react-router-dom'

const formatDate = (dateValue) =>
  new Date(dateValue).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

function EventCard({ event, onDelete, isDeleting }) {
  return (
    <article className="card event-card">
      <div className="event-card__header">
        <h3>{event.title}</h3>
        <span className="chip">Remaining quota: {event.quota}</span>
      </div>
      <p className="muted">{event.description}</p>
      <dl className="event-card__meta">
        <div>
          <dt>Date</dt>
          <dd>{formatDate(event.date)}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{event.location}</dd>
        </div>
      </dl>
      <div className="card-actions">
        <Link className="button button--primary" to={`/events/${event.id}`}>
          View Detail & Book Ticket
        </Link>
        <button
          className="button button--danger"
          type="button"
          onClick={() => onDelete(event)}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete Event'}
        </button>
      </div>
    </article>
  )
}

export default EventCard
