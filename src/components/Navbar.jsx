import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import ConnectModal from './ConnectModal'

export default function Navbar() {
  const { isConnected, address, shortenAddress, disconnect } = useWallet()
  const [showModal, setShowModal] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const links = [
    { path: '/', label: 'Home' },
    { path: '/mint', label: 'Mint NFT' },
    { path: '/donate', label: 'Donate' },
    { path: '/send', label: 'Send Tokens' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/about', label: 'About' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="navbar" id="main-navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">⚡</div>
            GaslessHub
          </Link>

          <div className="navbar-links">
            {links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            {isConnected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="wallet-status">
                  <span className="wallet-status-dot connected"></span>
                  {shortenAddress(address)}
                </div>
                <button className="btn btn-sm btn-secondary" onClick={disconnect} id="btn-disconnect">
                  Disconnect
                </button>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={() => setShowModal(true)} id="btn-connect-wallet">
                Connect Wallet
              </button>
            )}
            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              id="btn-mobile-menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <div className={`navbar-mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {showModal && <ConnectModal onClose={() => setShowModal(false)} />}
    </>
  )
}
