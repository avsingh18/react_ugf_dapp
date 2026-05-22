import { useState } from 'react'
import { useWallet } from '../context/WalletContext'

export default function ConnectModal({ onClose }) {
  const [privateKey, setPrivateKey] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { connectWithPrivateKey } = useWallet()

  const handleConnect = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!privateKey.trim()) {
      setError('Please enter a private key')
      return
    }

    setIsLoading(true)
    
    // Quick validation
    let pk = privateKey.trim()
    if (!pk.startsWith('0x')) {
      pk = '0x' + pk
    }

    if (pk.length !== 66) {
      setError('Invalid private key length. Must be 64 characters (or 66 with 0x).')
      setIsLoading(false)
      return
    }

    const result = await connectWithPrivateKey(pk)
    
    setIsLoading(false)
    if (result.success) {
      onClose()
    } else {
      setError(result.error || 'Failed to connect. Please check your private key.')
    }
  }

  // Pre-fill with a random dummy testing key for hackathon convenience if user wants
  const useTestKey = () => {
    // DO NOT USE IN PROD - THIS IS JUST FOR TESTNET EASE OF USE
    setPrivateKey('0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef')
  }

  return (
    <div className="connection-modal-overlay" onClick={onClose} id="modal-overlay">
      <div className="connection-modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 className="connection-modal-title">Connect Wallet</h2>
          <button onClick={onClose} style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>&times;</button>
        </div>
        
        <p className="connection-modal-desc">
          For this testnet dApp, enter a private key for a burner wallet on Base Sepolia. 
          <br/><br/>
          <strong style={{ color: 'var(--accent-amber)' }}>⚠️ Never use your mainnet private key! Use a burner wallet only!</strong>
        </p>

        <form onSubmit={handleConnect}>
          <div className="input-group">
            <label className="input-label">Private Key</label>
            <input
              type="password"
              className="input-field connection-modal-input"
              placeholder="0x..."
              value={privateKey}
              onChange={(e) => setPrivateKey(e.target.value)}
              id="input-private-key"
              autoFocus
            />
          </div>

          {error && <div style={{ color: 'var(--accent-rose)', fontSize: '0.85rem', marginBottom: '16px' }}>{error}</div>}

          <div className="connection-modal-actions">
            <button type="button" className="btn btn-outline" onClick={useTestKey} id="btn-use-test-key">
              Use Test Key
            </button>
            <button type="submit" className="btn btn-primary" disabled={isLoading} id="btn-submit-key">
              {isLoading ? <div className="loading-spinner" /> : 'Connect'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
