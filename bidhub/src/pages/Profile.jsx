import { useAuction } from '../context/AuctionContext'
import { motion } from 'framer-motion'
import { User, Package, Heart, Mail, Shield, TrendingUp } from 'lucide-react'

const Profile = () => {
  const { user, auctions, watchlist } = useAuction()
  
  const myAuctions = auctions.filter(a => a.seller === user.name)
  const watchedItems = auctions.filter(a => watchlist.includes(a.id))
  
  const totalBids = auctions.reduce((acc, auction) => {
    return acc + auction.bids.filter(b => b.user === user.name).length
  }, 0)

  const stats = [
    { icon: Package, label: 'My Listings', value: myAuctions.length },
    { icon: Heart, label: 'Watchlist', value: watchedItems.length },
    { icon: TrendingUp, label: 'Bids Placed', value: totalBids },
  ]

  return (
    <div className="min-h-screen py-10 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-3xl mb-10"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-5xl font-bold shadow-2xl">
              {user.name[0].toUpperCase()}
            </div>
            
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
              <div className="flex flex-col md:flex-row items-center gap-4 text-gray-400 mb-4">
                <span className="flex items-center gap-2">
                  <Mail size={18} />
                  {user.email}
                </span>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-indigo-300 text-sm">
                <Shield size={16} />
                {user.role === 'admin' ? 'Admin' : 'Verified'} Account
              </span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-indigo-600/20 rounded-xl flex items-center justify-center">
                <stat.icon className="text-indigo-400" size={28} />
              </div>
              <div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* My Auctions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Package className="text-indigo-400" />
              My Listings
            </h2>
            
            {myAuctions.length > 0 ? (
              <div className="space-y-4">
                {myAuctions.map(auction => (
                  <div key={auction.id} className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors">
                    <img src={auction.image} alt={auction.title} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h3 className="font-bold mb-1">{auction.title}</h3>
                      <p className="text-sm text-gray-400">{auction.bids.length} bids</p>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-400 font-bold">${auction.currentBid.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">Current</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass p-12 rounded-2xl text-center text-gray-400">
                <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>You haven't listed any items yet</p>
              </div>
            )}
          </motion.div>

          {/* Watchlist */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Heart className="text-indigo-400" />
              Watchlist
            </h2>
            
            {watchedItems.length > 0 ? (
              <div className="space-y-4">
                {watchedItems.map(auction => (
                  <div key={auction.id} className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors">
                    <img src={auction.image} alt={auction.title} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h3 className="font-bold mb-1">{auction.title}</h3>
                      <p className="text-sm text-gray-400">Ending soon</p>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-400 font-bold">${auction.currentBid.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">Current Bid</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass p-12 rounded-2xl text-center text-gray-400">
                <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Your watchlist is empty</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Profile