import { Link, NavLink } from 'react-router-dom'

function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <Link to="/jobs" className="brand">
        FairFlow
      </Link>
      <nav className="nav-links">
        <NavLink to="/jobs" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Jobs
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Profile
        </NavLink>
      </nav>
      <div className="nav-user-block">
        <span>{user?.name || 'Guest'}</span>
        <button type="button" className="secondary-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
