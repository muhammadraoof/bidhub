import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuction } from '../context/AuctionContext'
import { motion } from 'framer-motion'
import { Upload, Package, Tag, DollarSign, Clock, Image as ImageIcon, FileText } from 'lucide-react'

const CreateAuction = () => {
  const { createAuction } = useAuction()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    startingPrice: '',
    endTime: '',
    image: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      createAuction(form)
      setLoading(false)
      navigate('/')
    }, 1000)
  }

  const inputClasses = "w-full bg-[#12121a] border border-gray-700 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-indigo-500 transition-all text-white"

  // Minimum datetime: now + 1 hour
  const minDateTime = new Date(Date.now() + 3600000).toISOString().slice(0, 16)

  return (
    <div className="min-h-screen py-10 px-6">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold mb-2">Create Auction</h1>
          <p className="text-gray-400 mb-8">List your item and start receiving bids</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="glass p-8 md:p-12 rounded-3xl space-y-6"
        >
          {/* Title */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Item Title *</label>
            <div className="relative">
              <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                required
                placeholder="e.g., Vintage Rolex Watch"
                className={inputClasses}
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />
            </div>
          </div>

          {/* Category & Price */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Category *</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  required
                  className={inputClasses + " appearance-none cursor-pointer"}
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Watches">Watches</option>
                  <option value="Art">Art</option>
                  <option value="Cars">Cars</option>
                  <option value="Jewelry">Jewelry</option>
                  <option value="Collectibles">Collectibles</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Starting Price ($) *</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  required
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="0.00"
                  className={inputClasses}
                  value={form.startingPrice}
                  onChange={e => setForm({ ...form, startingPrice: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* End Time */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Auction End Time *</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                required
                type="datetime-local"
                min={minDateTime}
                className={inputClasses}
                value={form.endTime}
                onChange={e => setForm({ ...form, endTime: e.target.value })}
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Image URL *</label>
            <div className="relative">
              <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                required
                type="url"
                placeholder="https://images.unsplash.com/..."
                className={inputClasses}
                value={form.image}
                onChange={e => setForm({ ...form, image: e.target.value })}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">Use any image URL (Unsplash recommended)</p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Description *</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
              <textarea
                required
                rows="5"
                placeholder="Describe your item in detail..."
                className="w-full bg-[#12121a] border border-gray-700 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-indigo-500 transition-all resize-none text-white"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-indigo-500/30 disabled:opacity-50"
          >
            <Upload size={20} />
            {loading ? 'Creating Auction...' : 'Launch Auction'}
          </button>
        </motion.form>
      </div>
    </div>
  )
}

export default CreateAuction
