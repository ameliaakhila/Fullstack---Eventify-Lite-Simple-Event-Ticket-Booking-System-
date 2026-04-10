import { useState } from 'react'

const formatDate = (dateValue) =>
  new Date(dateValue).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

function TicketTable({ tickets, onUpdate, onDelete, updatingTicketId, deletingTicketId }) {
  const [editingTicketId, setEditingTicketId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', email: '', quantity: 1 })

  const startEdit = (ticket) => {
    setEditingTicketId(ticket.id)
    setEditForm({
      name: ticket.name,
      email: ticket.email,
      quantity: Number(ticket.quantity),
    })
  }

  const cancelEdit = () => {
    setEditingTicketId(null)
    setEditForm({ name: '', email: '', quantity: 1 })
  }

  const handleEditChange = (event) => {
    const { name, value } = event.target
    setEditForm((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value,
    }))
  }

  const handleSave = async (ticketId) => {
    const isSuccess = await onUpdate(ticketId, editForm)
    if (isSuccess) {
      cancelEdit()
    }
  }

  if (tickets.length === 0) {
    return <p className="card empty">No tickets found for this selection.</p>
  }

  return (
    <div className="card table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Event</th>
            <th>Name</th>
            <th>Email</th>
            <th>Quantity</th>
            <th>Booked At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>#{ticket.id}</td>
              <td>{ticket.event_title}</td>
              <td>
                {editingTicketId === ticket.id ? (
                  <input
                    className="table-input"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                  />
                ) : (
                  ticket.name
                )}
              </td>
              <td>
                {editingTicketId === ticket.id ? (
                  <input
                    className="table-input"
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditChange}
                  />
                ) : (
                  ticket.email
                )}
              </td>
              <td>
                {editingTicketId === ticket.id ? (
                  <input
                    className="table-input table-input--small"
                    type="number"
                    min="1"
                    name="quantity"
                    value={editForm.quantity}
                    onChange={handleEditChange}
                  />
                ) : (
                  ticket.quantity
                )}
              </td>
              <td>{formatDate(ticket.created_at)}</td>
              <td>
                <div className="table-actions">
                  {editingTicketId === ticket.id ? (
                    <>
                      <button
                        className="button button--primary"
                        type="button"
                        onClick={() => handleSave(ticket.id)}
                        disabled={updatingTicketId === ticket.id}
                      >
                        {updatingTicketId === ticket.id ? 'Saving...' : 'Save'}
                      </button>
                      <button className="button button--secondary" type="button" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="button button--secondary" type="button" onClick={() => startEdit(ticket)}>
                        Edit
                      </button>
                      <button
                        className="button button--danger"
                        type="button"
                        onClick={() => onDelete(ticket)}
                        disabled={deletingTicketId === ticket.id}
                      >
                        {deletingTicketId === ticket.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TicketTable
