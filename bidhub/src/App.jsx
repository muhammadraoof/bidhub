import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuctionProvider, useAuction } from './context/AuctionContext'
import Navbar from './components/Navbar'
import Background from './components/Background'
import Home from './pages/Home'
import Auth from './pages/Auth'
import AuctionDetails from './pages/AuctionDetails'
import CreateAuction from './pages/CreateAuction'
import Profile from './pages/Profile'

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user } = useAuction()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AppContent() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f]">
      <Background />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth type="login" />} />
        <Route path="/register" element={<Auth type="register" />} />
        <Route path="/auction/:id" element={<AuctionDetails />} />
        <Route path="/create" element={
          <ProtectedRoute><CreateAuction /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuctionProvider>
        <AppContent />
      </AuctionProvider>
    </Router>
  )
}

export default App