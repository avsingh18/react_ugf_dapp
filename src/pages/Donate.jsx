import { useState } from 'react'
import { ethers } from 'ethers'
import { useWallet } from '../context/WalletContext'
import { fullGaslessTransaction } from '../services/ugf'

// Dummy Charity Contract
const CHARITY_CONTRACT = '0x9876543210987654321098765432109876543210'

export default function Donate() {
  const { isConnected, wallet, addTx } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const [amount, setAmount] = useState('10')

  const handleDonate = async () => {
    if (!isConnected) {
      setError('Please connect wallet first')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess(null)

      // Dummy ABI for donation
      const abi = ['function donate(uint256 amount)']
      const iface = new ethers.Interface(abi)
      
      const parsedAmount = ethers.parseUnits(amount, 18)
      const data = iface.encodeFunctionData('donate', [parsedAmount])

      const txObject = {
        to: CHARITY_CONTRACT,
        data: data,
        value: '0'
      }

      const result = await fullGaslessTransaction(
        wallet, 
        txObject, 
        async () => ({
          to: CHARITY_CONTRACT,
          data: data,
          value: 0n
        })
      )

      setSuccess({
        hash: result.txHash,
        amount: amount
      })

      addTx({
        type: 'Donation',
        hash: result.txHash,
        value: `${amount} TYI`,
        timestamp: new Date().toISOString()
      })

    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to donate.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container action-page">
      <div className="action-page-header text-center" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 className="action-page-title">Gasless Donations</h1>
        <p className="action-page-subtitle">Support open source projects on Base Sepolia without worrying about gas fees.</p>
      </div>

      <div className="action-layout">
        <div className="action-info-card">
          <div className="badge badge-green" style={{ marginBottom: '16px' }}>Public Goods</div>
          <h2 className="action-page-title" style={{ fontSize: '1.5rem' }}>Support the Ecosystem</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem', lineHeight: '1.8' }}>
            Normally, micro-donations are killed by gas fees. UGF changes the math by letting you sponsor transactions dynamically, entirely funded by stablecoins.
          </p>

          <h3 className="action-info-title">Donation Details</h3>
          <ul className="action-info-list">
            <li className="action-info-item">
              <span className="action-info-key">Recipient</span>
              <span className="action-info-value">Public Goods Pool</span>
            </li>
            <li className="action-info-item">
              <span className="action-info-key">Network</span>
              <span className="action-info-value">Base Sepolia</span>
            </li>
            <li className="action-info-item">
              <span className="action-info-key">Gas Cost</span>
              <span className="action-info-value" style={{ color: 'var(--accent-green)' }}>Sponsored</span>
            </li>
          </ul>
        </div>

        <div className="action-form-card">
          <div className="action-form-title">
            Select Amount
          </div>

          <div className="donate-tiers">
            {['5', '10', '50'].map(tier => (
              <div 
                key={tier}
                className={`donate-tier ${amount === tier ? 'selected' : ''}`}
                onClick={() => setAmount(tier)}
              >
                <div className="donate-tier-amount">{tier}</div>
                <div className="donate-tier-label">TYI Mock USD</div>
              </div>
            ))}
          </div>

          <div className="action-form-fields" style={{ marginBottom: '24px' }}>
            <div className="input-group">
              <label className="input-label">Custom Amount</label>
              <input 
                type="number" 
                className="input-field" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
              />
            </div>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', height: '56px', fontSize: '1.1rem', background: 'var(--gradient-green)' }}
            disabled={loading || !isConnected}
            onClick={handleDonate}
          >
            {loading ? <div className="loading-spinner"></div> : 'Donate Gaslessly'}
          </button>

          {!isConnected && <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.85rem', color: 'var(--accent-rose)' }}>Wallet not connected</div>}
          
          {error && <div className="toast toast-error">{error}</div>}
          
          {success && (
            <div className="toast toast-success" style={{ position: 'relative', bottom: 'auto', right: 'auto', marginTop: '24px', animation: 'none', maxWidth: '100%' }}>
              <div style={{ fontWeight: 'bold' }}>Donation sent!</div>
              <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>{success.hash}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
