import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import ProfileMenu from './ProfileMenu'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, profile, signOut, loading } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Find Experts', path: '/experts' },
    { name: 'Disease Detection', path: '/disease-upload' },
    { name: 'Profit Prediction', path: '/crop-profit-prediction' },
    { name: 'Orchard Analytics', path: '/orchard-analytics' },
    { name: 'Community', path: '/community' },
    { name: 'Contact', path: '/contact' },
  ]

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-white/70 shadow-soft'
          : 'bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-2xl">🌱</span>
            <span className="font-heading font-bold text-lg text-[#1B4332] transition-colors">
              Farmers Market
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 text-sm xl:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors font-medium ${location.pathname === link.path
                    ? 'text-primary'
                    : 'text-[#374151] hover:text-primary'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Auth Buttons / Profile Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
            ) : user ? (
              <ProfileMenu />
            ) : (
              <>
                <Link to="/login" className="font-medium text-primary transition-colors hover:text-[#1B5E20]">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${'text-primary'
              }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-2 rounded-lg transition-colors ${location.pathname === link.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2 border-t">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-primary font-medium"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="block px-3 py-2 text-primary font-medium" onClick={() => setIsOpen(false)}>
                      Login
                    </Link>
                    <Link to="/register" className="block btn-primary text-center" onClick={() => setIsOpen(false)}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
