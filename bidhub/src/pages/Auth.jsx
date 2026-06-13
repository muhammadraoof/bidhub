import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuction } from '../context/AuctionContext'
import { motion } from 'framer-motion'
import { Gavel, Mail, Lock, User } from 'lucide-react'

const Auth = ({ type }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const { login, register } = useAuction()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    let res
    if (type === 'login') {
      res = await login(formData.email, formData.password)
    } else {
      if (!formData.name.trim()) {
        setError('Please enter your name')
        setLoading(false)
        return
      }
      res = await register(formData.name, formData.email, formData.password)
    }

    if (res.success) {
      navigate('/')
    } else {
      setError(res.message || 'Something went wrong')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-strong p-8 md:p-12 rounded-3xl w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4">
            <Gavel className="text-white w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold mb-2">
            {type === 'login' ? 'Welcome Back' : 'Join BidHub'}
          </h2>
          <p className="text-gray-400">
            {type === 'login' ? 'Sign in to continue bidding' : 'Create your account today'}
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500/50 text-red-200 p-4 rounded-xl mb-6 text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {type === 'register' && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full bg-[#12121a] border border-gray-700 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-indigo-500 transition-all text-white"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-[#12121a] border border-gray-700 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-indigo-500 transition-all text-white"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="password"
              placeholder="Password"
              required
              minLength={6}
              className="w-full bg-[#12121a] border border-gray-700 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-indigo-500 transition-all text-white"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-500/30"
          >
            {loading ? 'Please wait...' : (type === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400">
          {type === 'login' ? "Don't have an account? " : "Already have an account? "}
          <Link
            to={type === 'login' ? '/register' : '/login'}
            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            {type === 'login' ? 'Register' : 'Login'}
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default Auth
