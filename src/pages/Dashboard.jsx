import { useWallet } from '../context/WalletContext'

export default function Dashboard() {
  const { isConnected, balance, address, txHistory } = useWallet()

  if (!isConnected) {
    return (
      <div className="page-container" style={{ padding: '100px 0' }}>
        <div className="empty-state">
          <div className="empty-state-icon">🔌</div>
          <h2 style={{ marginBottom: '16px' }}>Dashboard Offline</h2>
          <p className="empty-state-text" style={{ marginBottom: '32px' }}>Connect your wallet to view your GaslessHub statistics and history.</p>
          <div className="badge badge-amber">Awaiting Connection</div>
        </div>
      </div>
    )
  }

  const totalGasSaved = txHistory.length * 1.5 // Rough estimation just for visual effect
  const uniqueContracts = new Set(txHistory.map(tx => tx.type)).size

  return (
    <div className="page-container" style={{ padding: '80px 0' }}>
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>Your Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track your gasless activities and Mock USD balance.</p>
        </div>
        <div className="wallet-status" style={{ padding: '10px 20px', background: 'var(--bg-card-hover)' }}>
          <span className="wallet-status-dot connected"></span>
          Connected: {address.substring(0,6)}...{address.substring(38)}
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-label">TYI Balance (Mock USD)</div>
          <div className="dashboard-stat-value" style={{ color: 'var(--accent-green)' }}>
            $ 100.00
          </div>
          <div className="dashboard-stat-change" style={{ color: 'var(--text-tertiary)' }}>Testnet faucet loaded</div>
        </div>
        
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-label">Base ETH Balance</div>
          <div className="dashboard-stat-value" style={{ color: 'var(--accent-rose)' }}>
            {Number(balance).toFixed(4)}
          </div>
          <div className="dashboard-stat-change" style={{ color: 'var(--text-secondary)' }}>You don't need this anyway!</div>
        </div>
        
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-label">Gasless Txs Sent</div>
          <div className="dashboard-stat-value">{txHistory.length}</div>
          <div className="dashboard-stat-change" style={{ color: 'var(--accent-secondary)' }}>Across {uniqueContracts} dApps</div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-label">Est. ETH Saved</div>
          <div className="dashboard-stat-value">~{totalGasSaved}</div>
          <div className="dashboard-stat-change" style={{ color: 'var(--text-tertiary)' }}>USD Equivalent</div>
        </div>
      </div>

      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px' }}>Recent Remote Transactions</h3>
      
      {txHistory.length === 0 ? (
        <div className="empty-state" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-lg)' }}>
          <div className="empty-state-icon">📝</div>
          <h3 style={{ marginBottom: '8px' }}>No transactions yet</h3>
          <p className="empty-state-text">Start exploring the dApp by minting an NFT or donating!</p>
        </div>
      ) : (
        <div className="tx-history">
          <div className="tx-history-header" style={{ display: 'grid', gridTemplateColumns: '50px 1fr 150px', gap: '16px' }}>
            <div></div>
            <div>Details</div>
            <div style={{ textAlign: 'right' }}>Value Passed</div>
          </div>
          
          {txHistory.map((tx, i) => (
            <div key={i} className="tx-history-item">
              <div className="tx-history-icon" style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
                {tx.type.includes('Mint') ? '🖼️' : tx.type.includes('Donate') ? '🎁' : '💸'}
              </div>
              <div className="tx-history-info">
                <div className="tx-history-type">{tx.type}</div>
                <div className="tx-history-hash-small">Hash: {tx.hash}</div>
                <div className="tx-history-time">
                  {new Date(tx.timestamp).toLocaleString()}
                </div>
              </div>
              <div className="tx-history-amount">
                <div className="tx-history-value">{tx.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
