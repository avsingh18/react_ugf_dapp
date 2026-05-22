import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { WalletProvider } from './context/WalletContext'
import Navbar from './components/Navbar'
import Splash from './components/Splash'
import Home from './pages/Home'
import Mint from './pages/Mint'
import Donate from './pages/Donate'
import Send from './pages/Send'
import Dashboard from './pages/Dashboard'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AppContent() {
  return (
    <div className="layout">
      <ScrollToTop />
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mint" element={<Mint />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/send" element={<Send />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-brand">⚡ GaslessHub</div>
            <div className="footer-copy">Built for UGF Hackathon 2026. Non-production demonstration.</div>
          </div>
          
          <div className="footer-links">
            <a href="https://universalgasframework.com" target="_blank" rel="noreferrer" className="footer-link">UGF Network</a>
            <a href="https://github.com/TychiWallet/ugf-testnet-js" target="_blank" rel="noreferrer" className="footer-link">SDK Source</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <WalletProvider>
      <Splash />
      <AppContent />
    </WalletProvider>
  )
}
