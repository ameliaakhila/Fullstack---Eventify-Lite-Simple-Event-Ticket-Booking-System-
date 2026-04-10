import { Route, Routes } from 'react-router-dom'
import CreateEventPage from '../pages/CreateEventPage'
import EventDetailPage from '../pages/EventDetailPage'
import EventsPage from '../pages/EventsPage'
import NotFoundPage from '../pages/NotFoundPage'
import TicketsPage from '../pages/TicketsPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<EventsPage />} />
      <Route path="/events/:id" element={<EventDetailPage />} />
      <Route path="/tickets" element={<TicketsPage />} />
      <Route path="/create-event" element={<CreateEventPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
