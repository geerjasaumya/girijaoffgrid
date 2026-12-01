import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav style={{ backgroundColor: '#F5F0E8', borderBottom: '1px solid #DDD6C8' }} className="px-6 py-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          {!isHome && (
            <Link
              to="/"
              title="Back to all spaces"
              aria-label="Back to all spaces"
              className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-3 py-1 transition-colors hover:bg-[#EDE8DC]"
              style={{ color: '#1B2A4A', border: '1px solid #DDD6C8' }}
            >
              <span className="leading-none">←</span> All spaces
            </Link>
          )}
          <Link
            to="/"
            title="Go to homepage"
            className="text-lg font-semibold"
            style={{ color: '#1B2A4A' }}
          >
            girijaoffgrid
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {isAdmin ? (
            <>
              <Link to="/admin" title="Create a new space" className="text-sm font-medium" style={{ color: '#1B2A4A' }}>
                Admin
              </Link>
              <button onClick={handleLogout} title="Log out" className="text-sm font-medium" style={{ color: '#3D5A8A' }}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" title="Log in" className="text-sm font-medium" style={{ color: '#1B2A4A' }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}