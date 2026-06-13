import { useAuction } from '../context/AuctionContext'
import AuctionCard from '../components/AuctionCard'
import CosmicAnimation from '../components/CosmicAnimation'
import { motion } from 'framer-motion'
import { TrendingUp, Clock, Shield, Zap } from 'lucide-react'

const Home = () => {
  const { auctions } = useAuction()

  const features = [
    { icon: Shield, title: 'Secure Bidding', desc: 'Encrypted transactions' },
    { icon: Zap, title: 'Real-time Updates', desc: 'Live bid notifications' },
    { icon: Clock, title: 'Auction Timer', desc: 'Precise countdowns' },
    { icon: TrendingUp, title: 'Best Prices', desc: 'Competitive bidding' },
  ]

  return (
    <div className="relative min-h-screen">
      <CosmicAnimation />
      
      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Discover Rare
              </span>
              <br />
              <span className="text-white">Treasures</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              The premium marketplace for collectors. Bid on exclusive watches, art, 
              electronics, and more in real-time auctions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-2xl hover:shadow-indigo-500/50">
                Explore Auctions
              </button>
              <button className="px-8 py-4 glass rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                How It Works
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl text-center card-hover"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Auctions Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Live Auctions</h2>
            <p className="text-gray-400">Bid now on these exclusive items</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {auctions.map((auction, idx) => (
              <motion.div
                key={auction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <AuctionCard auction={auction} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home