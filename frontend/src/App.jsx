import { NavLink } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-block">
          <p className="brand-block__kicker">Event Operations Dashboard</p>
          <h1>Eventify Lite</h1>
          <p>
            Manage events, bookings, and ticket operations in a clean interface designed for smooth daily
            workflow.
          </p>
        </div>
        <nav className="main-nav" aria-label="Main menu">
          <NavLink to="/" end>
            Event List
          </NavLink>
          <NavLink to="/tickets">Ticket List</NavLink>
          <NavLink to="/create-event">Create Event</NavLink>
        </nav>
      </header>

      <main className="app-content">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
