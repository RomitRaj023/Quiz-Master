import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600" onClick={closeMenu}>QuizMaster</Link>

        <button
          className="md:hidden p-2 text-gray-600 hover:text-indigo-600"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className={`${menuOpen ? 'block' : 'hidden'} md:flex md:items-center md:gap-4 absolute md:static top-14 left-0 right-0 bg-white md:bg-transparent shadow-md md:shadow-none z-10`}>
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-4 md:p-0">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 py-2 md:py-0" onClick={closeMenu}>Home</Link>
            <Link to="/quizzes" className="text-gray-600 hover:text-indigo-600 py-2 md:py-0" onClick={closeMenu}>Quizzes</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 py-2 md:py-0" onClick={closeMenu}>Dashboard</Link>
                <Link to="/create-quiz" className="text-gray-600 hover:text-indigo-600 py-2 md:py-0" onClick={closeMenu}>Create Quiz</Link>
                <button
                  onClick={handleLogout}
                  className="bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300 mt-2 md:mt-0"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 py-2 md:py-0" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 mt-2 md:mt-0" onClick={closeMenu}>Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
