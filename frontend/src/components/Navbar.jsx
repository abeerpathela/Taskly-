
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout, darkMode, toggleDarkMode } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={{
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'var(--text-primary)'
        }}>
          📋 Taskly
        </Link>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button onClick={toggleDarkMode} className="secondary" style={{ padding: '0.5rem' }}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          {user && (
            <>
              <Link to="/" style={{ color: 'var(--text-primary)' }}>Dashboard</Link>
              <Link to="/projects" style={{ color: 'var(--text-primary)' }}>Projects</Link>
              <Link to="/profile" style={{ color: 'var(--text-primary)' }}>Profile</Link>
              {user.role === 'admin' && <Link to="/admin" style={{ color: 'var(--text-primary)' }}>Admin</Link>}
              <button onClick={handleLogout} className="secondary">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
