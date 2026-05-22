import { useState } from 'react'
import { ethers } from 'ethers'
import { useWallet } from '../context/WalletContext'
import { fullGaslessTransaction } from '../services/ugf'

// Dummy ERC20 Token Contract
const TOKEN_CONTRACT = '0xabcdefabcdefabcdefabcdefabcdefabcdefabcdef'

export default function Send() {
  const { isConnected, wallet, addTx } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')

  const handleSend = async (e) => {
    e.preventDefault()
    
    if (!isConnected) {
      setError('Please connect wallet first')
      return
    }

    if (!recipient || !amount) {
      setError('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess(null)

      // ERC20 Transfer ABI
      const abi = ['function transfer(address to, uint256 amount)']
      const iface = new ethers.Interface(abi)
      
      const parsedAmount = ethers.parseUnits(amount, 18)
      const data = iface.encodeFunctionData('transfer', [recipient, parsedAmount])

      const txObject = {
        to: TOKEN_CONTRACT,
        data: data,
        value: '0'
      }

      const result = await fullGaslessTransaction(
        wallet, 
        txObject, 
        async () => ({
          to: TOKEN_CONTRACT,
          data: data,
          value: 0n
        })
      )

      setSuccess({
        hash: result.txHash,
        recipient,
        amount
      })

      addTx({
        type: 'Token Transfer',
        hash: result.txHash,
        value: `${amount} TKN`,
        timestamp: new Date().toISOString()
      })
      
      setRecipient('')
      setAmount('')

    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to send tokens.')
    } finally {
      setLoading(false)
    }
  }

  // Helper to pre-fill test address
  const autofillAddress = () => {
    setRecipient('0x111122223333444455556666777788889999aaaa')
  }

  return (
    <div className="page-container action-page">
      <div className="action-page-header text-center" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 className="action-page-title">Send Tokens</h1>
        <p className="action-page-subtitle">Transfer standard ERC-20 tokens via Remote Transactions. No ETH required.</p>
      </div>

      <div className="action-layout">
        <div className="action-form-card">
          <div className="action-form-title">
            Transfer Token
          </div>

          <form onSubmit={handleSend}>
            <div className="action-form-fields" style={{ marginBottom: '32px' }}>
              <div className="input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label className="input-label">Recipient Address</label>
                  <button type="button" onClick={autofillAddress} style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)' }}>Auto-fill Test</button>
                </div>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="0x..."
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>
              
              <div className="input-group">
                <label className="input-label">Amount</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="number" 
                    className="input-field" 
                    style={{ width: '100%', paddingRight: '60px' }}
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0"
                    step="0.01"
                  />
                  <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)', fontWeight: '600', fontSize: '0.9rem' }}>
                    TKN
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="btn btn-primary" 
              style={{ width: '100%', height: '56px', fontSize: '1.1rem' }}
              disabled={loading || !isConnected}
            >
              {loading ? <div className="loading-spinner"></div> : 'Send Gaslessly'}
            </button>

            {!isConnected && <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.85rem', color: 'var(--accent-rose)' }}>Wallet not connected</div>}
          </form>
          
          {error && <div className="toast toast-error">{error}</div>}
          
          {success && (
            <div className="tx-result">
              <div className="tx-result-title">🚀 Transfer Successful!</div>
              <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Sent {success.amount} TKN to {success.recipient.substring(0,6)}...{success.recipient.substring(38)}</p>
              <div className="tx-result-hash">{success.hash}</div>
            </div>
          )}
        </div>

        <div className="action-info-card">
          <div className="badge badge-amber" style={{ marginBottom: '16px' }}>ERC-20 Compatibility</div>
          <h2 className="action-page-title" style={{ fontSize: '1.5rem' }}>Send any Token</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem', lineHeight: '1.8' }}>
            UGF allows you to build agentic wallets where users can transfer assets out without ever funding the origin wallet with gas tokens.
          </p>

          <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', marginBottom: '24px' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Standard Web3 Flow</h4>
            <div style={{ color: 'var(--accent-rose)', textDecoration: 'line-through', fontSize: '0.9rem' }}>1. Buy ETH on exchange</div>
            <div style={{ color: 'var(--accent-rose)', textDecoration: 'line-through', fontSize: '0.9rem' }}>2. Transfer ETH to wallet</div>
            <div style={{ color: 'var(--accent-rose)', textDecoration: 'line-through', fontSize: '0.9rem' }}>3. Send tokens paying ETH gas</div>
          </div>

          <div style={{ padding: '16px', background: 'var(--accent-glow)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-accent)' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>UGF Flow</h4>
            <div style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem' }}>1. Click send. (Gas paid in TYI)</div>
          </div>
        </div>
      </div>
    </div>
  )
}
