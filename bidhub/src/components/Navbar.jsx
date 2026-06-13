import { Link, useNavigate } from 'react-router-dom'
import { useAuction } from '../context/AuctionContext'
import { Gavel, User, LogOut, PlusCircle, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const { user, logout } = useAuction()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="glass-strong sticky top-0 z-50 px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <Gavel className="text-indigo-400 w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 bg-indigo-500/30 blur-xl rounded-full group-hover:bg-indigo-500/50 transition-all" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            BidHub
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              <Link to="/create" className="flex items-center gap-2 text-gray-300 hover:text-indigo-400 transition-colors">
                <PlusCircle size={20} />
                <span>Create</span>
              </Link>
              <Link to="/profile" className="flex items-center gap-2 text-gray-300 hover:text-indigo-400 transition-colors">
                <User size={20} />
                <span>{user.name}</span>
              </Link>
              <button 
                onClick={handleLogout} 
                className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="flex gap-4">
              <Link to="/login" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-indigo-500/30"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong mt-4 rounded-xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {user ? (
                <>
                  <Link to="/create" className="flex items-center gap-2 text-gray-300 hover:text-indigo-400">
                    <PlusCircle size={20} />
                    <span>Create Auction</span>
                  </Link>
                  <Link to="/profile" className="flex items-center gap-2 text-gray-300 hover:text-indigo-400">
                    <User size={20} />
                    <span>Profile</span>
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 text-gray-300 hover:text-red-400">
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-300 hover:text-white py-2">Login</Link>
                  <Link to="/register" className="bg-indigo-600 px-4 py-2 rounded-lg text-center hover:bg-indigo-700">Register</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar