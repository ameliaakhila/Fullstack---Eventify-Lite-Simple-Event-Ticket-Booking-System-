import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  quantity: 1,
}

function BookingForm({ eventId, onSubmit, isSubmitting }) {
  const [form, setForm] = useState(initialForm)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const isSuccess = await onSubmit({
      ...form,
      event_id: eventId,
    })

    if (isSuccess) {
      setForm(initialForm)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Book Ticket</h3>
      <label>
        Full Name
        <input
          required
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Alex Morgan"
        />
      </label>
      <label>
        Email Address
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g. alex@email.com"
        />
      </label>
      <label>
        Ticket Quantity
        <input
          required
          min="1"
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
        />
      </label>
      <button className="button button--primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Processing...' : 'Book Now'}
      </button>
    </form>
  )
}

export default BookingForm
