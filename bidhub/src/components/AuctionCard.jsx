import { motion } from 'framer-motion'
import { Heart, Clock, Gavel, TrendingUp } from 'lucide-react'
import { useCountdown } from '../hooks/useCountdown'
import { useAuction } from '../context/AuctionContext'
import { Link } from 'react-router-dom'

const AuctionCard = ({ auction }) => {
  const timeLeft = useCountdown(auction.endTime)
  const { toggleWatchlist, watchlist } = useAuction()
  const isWatching = watchlist.includes(auction.id)

  const formatTime = (t) => t < 10 ? `0${t}` : t

  const isEndingSoon = timeLeft.days === 0 && timeLeft.hours < 24

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="glass rounded-2xl overflow-hidden card-hover group"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={auction.image} 
          alt={auction.title} 
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60" />
        
        {/* Watchlist Button */}
        <button 
          onClick={(e) => { e.preventDefault(); toggleWatchlist(auction.id) }}
          className={`absolute top-4 right-4 p-3 rounded-full glass hover:scale-110 transition-transform ${
            isWatching ? 'text-red-500' : 'text-white'
          }`}
        >
          <Heart fill={isWatching ? "currentColor" : "none"} size={20} />
        </button>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-indigo-600/80 backdrop-blur-sm rounded-full text-xs font-medium">
            {auction.category}
          </span>
        </div>

        {/* Timer Badge */}
        <div className={`absolute bottom-4 left-4 px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 ${
          isEndingSoon ? 'bg-red-500/80 animate-pulse' : 'bg-[#12121a]/80'
        }`}>
          <Clock size={14} />
          {timeLeft.days > 0 && `${timeLeft.days}d `}
          {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors">
          {auction.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {auction.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-700">
          <div>
            <p className="text-xs text-gray-500 mb-1">Current Bid</p>
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-emerald-400" />
              <p className="text-2xl font-bold text-emerald-400">
                ${auction.currentBid.toLocaleString()}
              </p>
            </div>
          </div>
          
          <Link 
            to={`/auction/${auction.id}`} 
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-indigo-500/30"
          >
            <Gavel size={18} />
            Bid Now
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default AuctionCard