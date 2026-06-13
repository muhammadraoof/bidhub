import { useParams, useNavigate } from 'react-router-dom'
import { useAuction } from '../context/AuctionContext'
import { useState } from 'react'
import { useCountdown } from '../hooks/useCountdown'
import { ArrowLeft, Clock, User, TrendingUp, Gavel, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

const AuctionDetails = () => {
  const { id } = useParams()
  const { auctions, placeBid, user } = useAuction()
  const navigate = useNavigate()
  const auction = auctions.find(a => a.id === id)
  const [bidAmount, setBidAmount] = useState('')
  const [bidError, setBidError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const timeLeft = useCountdown(auction?.endTime || new Date().toISOString())

  if (!auction) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Auction not found</h2>
        <button onClick={() => navigate('/')} className="text-indigo-400 hover:underline">
          Back to Home
        </button>
      </div>
    </div>
  )

  const handleBid = (e) => {
    e.preventDefault()
    setBidError('')
    setSuccessMessage('')

    if (!user) {
      setBidError('Please login to place a bid')
      return
    }

    const amount = parseFloat(bidAmount)
    if (!amount || amount <= auction.currentBid) {
      setBidError(`Bid must be higher than $${auction.currentBid.toLocaleString()}`)
      return
    }

    const result = placeBid(id, amount)
    if (result.success) {
      setSuccessMessage('Bid placed successfully!')
      setBidAmount('')
    } else {
      setBidError(result.message)
    }
  }

  const formatTime = (t) => String(t).padStart(2, '0')
  const minBid = auction.currentBid + 1

  return (
    <div className="min-h-screen py-10 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Auctions
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl overflow-hidden h-[500px]"
          >
            <img src={auction.image} alt={auction.title} className="w-full h-full object-cover" />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="inline-block px-4 py-2 bg-indigo-600/80 rounded-full text-sm font-medium mb-4">
              {auction.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">{auction.title}</h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">{auction.description}</p>

            {/* Timer & Price Card */}
            <div className="glass p-8 rounded-2xl mb-8 border border-indigo-500/30">
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <TrendingUp size={20} />
                    <span className="text-sm">Current Bid</span>
                  </div>
                  <p className="text-4xl font-bold text-emerald-400">
                    ${auction.currentBid.toLocaleString()}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <Clock size={20} />
                    <span className="text-sm">Time Remaining</span>
                  </div>
                  <div className="text-2xl font-mono font-bold">
                    {timeLeft.days}d {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                  </div>
                </div>
              </div>

              {/* Bid Form */}
              <form onSubmit={handleBid} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Your Bid (Min: ${minBid.toLocaleString()})
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min={minBid}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      className="w-full bg-[#12121a] border border-gray-700 rounded-xl pl-8 pr-4 py-4 text-xl focus:outline-none focus:border-indigo-500 transition-all text-white"
                      placeholder={minBid.toString()}
                      required
                    />
                  </div>
                </div>

                {bidError && <p className="text-red-400 text-sm">{bidError}</p>}
                {successMessage && <p className="text-emerald-400 text-sm">{successMessage}</p>}
                {!user && (
                  <p className="text-amber-400 text-sm flex items-center gap-2">
                    <User size={16} /> Please login to place a bid
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-indigo-500/30"
                >
                  <Gavel size={20} />
                  Place Bid
                </button>
              </form>
            </div>

            {/* Auction Meta */}
            <div className="glass p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Calendar size={20} className="text-indigo-400" />
                <span>Seller: <strong>{auction.seller}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <User size={20} className="text-indigo-400" />
                <span>{auction.bids.length} bids placed</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bid History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Bid History</h2>
          <div className="glass rounded-2xl overflow-hidden">
            {auction.bids.length > 0 ? (
              <div className="divide-y divide-gray-700">
                {auction.bids.map((bid, idx) => (
                  <div key={idx} className="p-4 flex justify-between items-center hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-medium">{bid.user}</p>
                        <p className="text-sm text-gray-400">{new Date(bid.time).toLocaleString()}</p>
                      </div>
                    </div>
                    <p className="text-xl font-bold text-emerald-400">${bid.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-400">
                <p>No bids yet. Be the first to bid!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AuctionDetails
