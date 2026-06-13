import React, { createContext, useContext, useState, useEffect } from 'react'

const AuctionContext = createContext()

const INITIAL_AUCTIONS = [
  {
    id: '1',
    title: 'Vintage Rolex Submariner 1980',
    description: "Rare vintage Rolex Submariner from 1980. Excellent condition with original box and papers. A true collector's piece.",
    category: 'Watches',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80',
    startingPrice: 5000,
    currentBid: 7250,
    endTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    seller: 'admin',
    bids: [
      { user: 'john_doe', amount: 7250, time: new Date().toISOString() },
      { user: 'watch_collector', amount: 6800, time: new Date().toISOString() },
    ],
    status: 'active'
  },
  {
    id: '2',
    title: 'MacBook Pro M3 Max 16"',
    description: 'Brand new sealed MacBook Pro with M3 Max chip, 36GB RAM, 1TB SSD. Space Black color.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=800&q=80',
    startingPrice: 2500,
    currentBid: 2500,
    endTime: new Date(Date.now() + 3600000 * 5).toISOString(),
    seller: 'tech_deals',
    bids: [],
    status: 'active'
  },
  {
    id: '3',
    title: 'Abstract Modern Art Painting',
    description: 'Original abstract painting by emerging artist. Oil on canvas, 48x36 inches. Signed and dated.',
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1541961017753-7bd40b552ecf?auto=format&fit=crop&w=800&q=80',
    startingPrice: 800,
    currentBid: 1250,
    endTime: new Date(Date.now() + 86400000 * 5).toISOString(),
    seller: 'art_gallery',
    bids: [
      { user: 'art_lover', amount: 1250, time: new Date().toISOString() },
    ],
    status: 'active'
  }
]

export const AuctionProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('bidhub_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })

  const [auctions, setAuctions] = useState(INITIAL_AUCTIONS)

  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('bidhub_watchlist')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('bidhub_user', JSON.stringify(user))
      } else {
        localStorage.removeItem('bidhub_user')
      }
    } catch { /* ignore storage errors */ }
  }, [user])

  useEffect(() => {
    try {
      localStorage.setItem('bidhub_watchlist', JSON.stringify(watchlist))
    } catch { /* ignore storage errors */ }
  }, [watchlist])

  const login = async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (email && password) {
          const newUser = {
            id: 'u1',
            name: email.split('@')[0],
            email,
            role: email.includes('admin') ? 'admin' : 'user'
          }
          setUser(newUser)
          resolve({ success: true, user: newUser })
        } else {
          resolve({ success: false, message: 'Invalid credentials' })
        }
      }, 800)
    })
  }

  const register = async (name, email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { id: Date.now().toString(), name, email, role: 'user' }
        setUser(newUser)
        resolve({ success: true })
      }, 800)
    })
  }

  const logout = () => {
    setUser(null)
  }

  const createAuction = (auctionData) => {
    const newAuction = {
      ...auctionData,
      id: Date.now().toString(),
      currentBid: parseFloat(auctionData.startingPrice),
      bids: [],
      seller: user.name,
      status: 'active',
      image: auctionData.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80'
    }
    setAuctions(prev => [newAuction, ...prev])
  }

  const placeBid = (auctionId, bidAmount) => {
    if (!user) return { success: false, message: 'Please login to bid' }

    let success = false
    setAuctions(prev => prev.map(auc => {
      if (auc.id === auctionId) {
        if (bidAmount <= auc.currentBid) return auc
        success = true
        return {
          ...auc,
          currentBid: bidAmount,
          bids: [
            { user: user.name, amount: bidAmount, time: new Date().toISOString() },
            ...auc.bids
          ]
        }
      }
      return auc
    }))

    return success
      ? { success: true }
      : { success: false, message: 'Bid must be higher than current bid' }
  }

  const toggleWatchlist = (id) => {
    setWatchlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const deleteAuction = (id) => {
    setAuctions(prev => prev.filter(a => a.id !== id))
  }

  return (
    <AuctionContext.Provider value={{
      user, login, register, logout,
      auctions, createAuction, placeBid,
      watchlist, toggleWatchlist, deleteAuction
    }}>
      {children}
    </AuctionContext.Provider>
  )
}

export const useAuction = () => useContext(AuctionContext)
