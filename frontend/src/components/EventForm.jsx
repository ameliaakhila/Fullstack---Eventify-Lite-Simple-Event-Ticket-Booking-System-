import { useEffect, useState } from 'react'

const initialState = {
  title: '',
  description: '',
  date: '',
  location: '',
  quota: 10,
}

const toDateTimeLocalValue = (dateValue) => {
  if (!dateValue) {
    return ''
  }

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const timezoneOffset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 16)
}

const createFormState = (initialValues) => ({
  title: initialValues?.title ?? initialState.title,
  description: initialValues?.description ?? initialState.description,
  date: initialValues?.date ? toDateTimeLocalValue(initialValues.date) : initialState.date,
  location: initialValues?.location ?? initialState.location,
  quota:
    initialValues?.quota === undefined || initialValues?.quota === null
      ? initialState.quota
      : Number(initialValues.quota),
})

function EventForm({
  onSubmit,
  isSubmitting,
  initialValues,
  formTitle = 'Create New Event',
  submitLabel = 'Save Event',
  submittingLabel = 'Saving...',
  resetOnSuccess = true,
}) {
  const [form, setForm] = useState(() => createFormState(initialValues))

  useEffect(() => {
    setForm(createFormState(initialValues))
  }, [
    initialValues?.title,
    initialValues?.description,
    initialValues?.date,
    initialValues?.location,
    initialValues?.quota,
  ])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'quota' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const isSuccess = await onSubmit(form)
    if (isSuccess && resetOnSuccess) {
      setForm(createFormState(initialValues))
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{formTitle}</h2>
      <label>
        Event Title
        <input
          required
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Frontend Workshop"
        />
      </label>
      <label>
        Description
        <textarea
          required
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          placeholder="Describe what this event is about"
        />
      </label>
      <label>
        Event Date & Time
        <input required type="datetime-local" name="date" value={form.date} onChange={handleChange} />
      </label>
      <label>
        Location
        <input
          required
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="e.g. Bandung, Indonesia"
        />
      </label>
      <label>
        Ticket Quota
        <input required min="0" type="number" name="quota" value={form.quota} onChange={handleChange} />
      </label>
      <button className="button button--primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? submittingLabel : submitLabel}
      </button>
    </form>
  )
}

export default EventForm
