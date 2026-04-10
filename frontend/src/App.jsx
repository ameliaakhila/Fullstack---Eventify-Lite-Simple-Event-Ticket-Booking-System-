import { NavLink } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-block">
          <h1>Eventify Lite</h1>
          <p>Simple event ticket booking app for learning fullstack fundamentals.</p>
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
