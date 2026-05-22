import { useState } from 'react'
import { ethers } from 'ethers'
import { useWallet } from '../context/WalletContext'
import { fullGaslessTransaction } from '../services/ugf'

// Dummy NFT Contract on Base Sepolia for Hackathon
const NFT_CONTRACT = '0x1234567890123456789012345678901234567890' 

export default function Mint() {
  const { isConnected, wallet, addTx } = useWallet()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const [selectedNFT, setSelectedNFT] = useState(1)
  
  const nfts = [
    { id: 1, name: 'UGF Pioneer', emoji: '🧑‍🚀' },
    { id: 2, name: 'Gasless Ghost', emoji: '👻' },
    { id: 3, name: 'Base Builder', emoji: '🏗️' }
  ]

  const handleMint = async () => {
    if (!isConnected) {
      setError('Please connect wallet first')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess(null)

      // Mock ABI data for minting an NFT
      const abi = ['function mint(uint256 id)']
      const iface = new ethers.Interface(abi)
      const data = iface.encodeFunctionData('mint', [selectedNFT])

      const txObject = {
        to: NFT_CONTRACT,
        data: data,
        value: '0'
      }

      // Execute UGF remote transaction
      const result = await fullGaslessTransaction(
        wallet, 
        txObject, 
        async () => ({
          to: NFT_CONTRACT,
          data: data,
          value: 0n
        })
      )

      setSuccess({
        hash: result.txHash,
        cost: result.settlementAmount
      })

      addTx({
        type: 'NFT Mint',
        hash: result.txHash,
        value: selectedNFT.toString(),
        timestamp: new Date().toISOString()
      })

    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to mint. Make sure you have Mock USD.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container action-page">
      <div className="action-page-header text-center" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 className="action-page-title">Mint without ETH</h1>
        <p className="action-page-subtitle">Select an NFT below and mint it completely gaslessly using UGF.</p>
      </div>

      <div className="action-layout">
        <div className="action-form-card">
          <div className="nft-preview">
            <div className="nft-preview-inner">
              <div className="nft-preview-emoji">{nfts.find(n => n.id === selectedNFT).emoji}</div>
              <div className="nft-preview-label">{nfts.find(n => n.id === selectedNFT).name}</div>
            </div>
          </div>
          
          <div className="input-label" style={{ marginBottom: '8px' }}>Choose Edition</div>
          <div className="nft-collection-grid" style={{ marginBottom: '24px' }}>
            {nfts.map((nft) => (
              <div 
                key={nft.id}
                className={`nft-mini ${selectedNFT === nft.id ? 'selected' : ''}`}
                onClick={() => setSelectedNFT(nft.id)}
              >
                {nft.emoji}
              </div>
            ))}
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', height: '56px', fontSize: '1.1rem' }}
            disabled={loading || !isConnected}
            onClick={handleMint}
          >
            {loading ? <div className="loading-spinner"></div> : 'Gasless Mint'}
          </button>

          {!isConnected && <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.85rem', color: 'var(--accent-rose)' }}>Wallet not connected</div>}
          
          {error && <div className="toast toast-error">{error}</div>}
          
          {success && (
            <div className="tx-result">
              <div className="tx-result-title">✨ Successfully Minted Gaslessly!</div>
              <div className="tx-result-hash">{success.hash}</div>
              <a href={`https://sepolia.basescan.org/tx/${success.hash}`} target="_blank" rel="noreferrer" className="tx-result-link">
                View on BaseScan →
              </a>
            </div>
          )}
        </div>

        <div className="action-info-card">
          <div className="badge badge-primary" style={{ marginBottom: '16px' }}>UGF Remote Tx</div>
          <h2 className="action-page-title" style={{ fontSize: '1.5rem' }}>How this works</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem', lineHeight: '1.8' }}>
            When you click Mint, you aren't sending an Ethereum transaction. Instead, you're signing an authorization for UGF to pay on your behalf.
          </p>

          <h3 className="action-info-title">Transaction Details</h3>
          <ul className="action-info-list">
            <li className="action-info-item">
              <span className="action-info-key">Network</span>
              <span className="action-info-value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="status-indicator status-online"></span> Base Sepolia
              </span>
            </li>
            <li className="action-info-item">
              <span className="action-info-key">ETH Required</span>
              <span className="action-info-value" style={{ color: 'var(--accent-green)' }}>0 ETH</span>
            </li>
            <li className="action-info-item">
              <span className="action-info-key">Estimated Fee</span>
              <span className="action-info-value">~1 TYI Mock USD</span>
            </li>
            <li className="action-info-item">
              <span className="action-info-key">Contract</span>
              <span className="action-info-value">{NFT_CONTRACT.substring(0,6)}...{NFT_CONTRACT.substring(38)}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
