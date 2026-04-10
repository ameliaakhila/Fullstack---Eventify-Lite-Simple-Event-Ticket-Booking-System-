import api from './api'

export const getTickets = async (eventId) => {
  const response = await api.get('/tickets', {
    params: eventId ? { eventId } : undefined,
  })

  return response.data
}

export const createTicket = async (payload) => {
  const response = await api.post('/tickets', payload)
  return response.data
}

export const updateTicket = async (id, payload) => {
  const response = await api.put(`/tickets/${id}`, payload)
  return response.data
}

export const deleteTicket = async (id) => {
  const response = await api.delete(`/tickets/${id}`)
  return response.data
}
