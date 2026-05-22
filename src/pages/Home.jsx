import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ethers } from 'ethers'

export default function Home() {
  return (
    <div className="page-container">
      <section className="hero-section">
        <div className="badge badge-primary hero-badge">Live on Base Sepolia</div>
        <h1 className="hero-title">
          Remote Transactions <br />
          <span className="hero-title-gradient">Without Liquid ETH</span>
        </h1>
        <p className="hero-subtitle">
          Experience the future of Web3 UX. Use UGF to route actions on Base Sepolia gaslessly. 
          Pay your transaction fees with TYI Mock USD instead of native ETH.
        </p>
        
        <div className="hero-actions">
          <Link to="/mint" className="btn btn-primary btn-lg">Try Gasless Minting</Link>
          <Link to="/docs" className="btn btn-secondary btn-lg">View Documentation</Link>
        </div>
        
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">0</div>
            <div className="hero-stat-label">ETH Required</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">100%</div>
            <div className="hero-stat-label">Gasless</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">Instant</div>
            <div className="hero-stat-label">Settlement</div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <div className="badge badge-green section-badge">Why UGF?</div>
          <h2 className="section-title">Frictionless Onchain UX</h2>
          <p className="section-subtitle">
            Remove the biggest hurdle to onboarding new users by abstracting away gas completely.
          </p>
        </div>
        
        <div className="grid-3">
          <div className="card">
            <div className="feature-card-icon" style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>⛽</div>
            <h3 className="feature-card-title">No Base ETH Needed</h3>
            <p className="feature-card-desc">
              Your users don't need a single drop of Base ETH in their wallets. UGF handles the underlying gas sponsorship invisibly.
            </p>
          </div>
          <div className="card">
            <div className="feature-card-icon" style={{ background: 'var(--accent-green-glow)', color: 'var(--accent-green)' }}>💵</div>
            <h3 className="feature-card-title">Pay with Stablecoins</h3>
            <p className="feature-card-desc">
              Users settle the transaction costs using TYI Mock USD. Familiar, predictable, and requires no multi-step swapping process.
            </p>
          </div>
          <div className="card">
            <div className="feature-card-icon" style={{ background: 'var(--accent-amber-glow)', color: 'var(--accent-amber)' }}>⚡</div>
            <h3 className="feature-card-title">Native EOA Support</h3>
            <p className="feature-card-desc">
              No need for smart contract wallets or complex ERC-4337 bundler setups. It simply works with any standard wallet.
            </p>
          </div>
        </div>
      </section>
      
      <section className="how-it-works">
        <div className="section-header">
          <h2 className="section-title">How UGF Works</h2>
        </div>
        
        <div className="how-it-works-flow">
          <div className="flow-step">
            <div className="flow-step-icon">📱</div>
            <div className="flow-step-label">App Initiates</div>
            <div className="flow-step-sub">User clicks action</div>
          </div>
          
          <div className="flow-arrow">→</div>
          
          <div className="flow-step">
            <div className="flow-step-icon">🧮</div>
            <div className="flow-step-label">UGF Quotes</div>
            <div className="flow-step-sub">Calculates TYI cost</div>
          </div>
          
          <div className="flow-arrow">→</div>
          
          <div className="flow-step">
            <div className="flow-step-icon">✍️</div>
            <div className="flow-step-label">User Approves</div>
            <div className="flow-step-sub">Signs EIP-712 msg</div>
          </div>
          
          <div className="flow-arrow">→</div>
          
          <div className="flow-step" style={{ borderColor: 'var(--accent-primary)', background: 'var(--accent-glow)' }}>
            <div className="flow-step-icon">🚀</div>
            <div className="flow-step-label">UGF Executes</div>
            <div className="flow-step-sub">Sponsors Base gas</div>
          </div>
        </div>
      </section>
    </div>
  )
}
