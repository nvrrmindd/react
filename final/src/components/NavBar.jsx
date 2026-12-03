import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import useFavorites from '../hooks/useFavorites'
import useTheme from '../hooks/useTheme'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/careers', label: 'Careers' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/skills', label: 'My skills' },
  { to: '/favorites', label: 'Saved' },
  { to: '/about', label: 'About' },
]

export default function NavBar() {
  const { user, loading, logout } = useAuth()
  const { count } = useFavorites()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-orb" aria-hidden="true" />
          SkillShift<span className="logo-tag">career planning for the AI era</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav className={`nav${menuOpen ? ' nav-open' : ''}`} id="main-nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="nav-btn">
              {link.label}
              {link.to === '/favorites' && count > 0 && <span className="counter">{count}</span>}
            </NavLink>
          ))}
          <button className="nav-btn" type="button" onClick={toggleTheme} aria-label="Switch theme">
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
          {loading ? null : user ? (
            <>
              <NavLink to="/profile" className="nav-btn login" title={user.email}>
                {user.displayName || user.email.split('@')[0]}
              </NavLink>
              <button className="nav-btn login" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-btn login">
                Login
              </NavLink>
              <NavLink to="/signup" className="nav-btn login">
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
