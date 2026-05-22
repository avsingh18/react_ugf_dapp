export default function About() {
  return (
    <div className="page-container">
      <div className="about-hero">
        <div className="badge badge-primary" style={{ marginBottom: '24px' }}>Hackathon Build</div>
        <h1 className="hero-title" style={{ fontSize: '3rem' }}>Building the <br/>Gasless Future</h1>
        <p className="hero-subtitle">
          GaslessHub is a demonstration of what becomes possible when we remove execution friction and let users pay in stablecoins. Built with the Universal Gas Framework (UGF) on Base Sepolia.
        </p>
      </div>

      <div className="about-content">
        <div className="about-grid">
          <div className="about-text-container">
            <h2 className="section-title" style={{ fontSize: '2rem', textAlign: 'left' }}>The Problem</h2>
            <div className="about-text">
              <p>
                To do anything on Ethereum historically required holding the native token (ETH) just to pay for blockspace. This created a massive friction point for onboarding new users into Web3. 
              </p>
              <p>
                Imagine trying to send a $10 USDC payment to a friend, but being stopped because you don't have $0.50 of ETH to pay the network fee. The UX was fundamentally broken.
              </p>
            </div>

            <h2 className="section-title" style={{ fontSize: '2rem', textAlign: 'left', marginTop: '48px' }}>The UGF Solution</h2>
            <div className="about-text">
              <p>
                UGF flips this paradigm on its head. Instead of the user needing liquid gas, UGF acts as an execution layer for Remote Transactions. 
              </p>
              <p>
                With UGF, you authorize a payment off-chain in a token you actually hold (like TYI Mock USD). A gateway settles that payment and sponsors the execution on the destination chain. The user never touches ETH, never needs an ERC-4337 smart account, and everything is settled instantly.
              </p>
            </div>
          </div>

          <div className="about-sidebar">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Important Links</h3>
            
            <a href="https://universalgasframework.com/docs" target="_blank" rel="noreferrer" className="about-link-card">
              <div className="about-link-icon" style={{ color: 'var(--accent-primary)' }}>📚</div>
              <div className="about-link-text">
                <div className="about-link-title">UGF Documentation</div>
                <div className="about-link-url">universalgasframework.com/docs</div>
              </div>
              <div className="about-link-arrow">↗</div>
            </a>

            <a href="https://github.com/TychiWallet/ugf-testnet-js" target="_blank" rel="noreferrer" className="about-link-card">
              <div className="about-link-icon" style={{ color: 'var(--text-primary)' }}>💻</div>
              <div className="about-link-text">
                <div className="about-link-title">Testnet JS SDK</div>
                <div className="about-link-url">github.com/TychiWallet/ugf-testnet-js</div>
              </div>
              <div className="about-link-arrow">↗</div>
            </a>

            <a href="https://universalgasframework.com/faucets" target="_blank" rel="noreferrer" className="about-link-card">
              <div className="about-link-icon" style={{ color: 'var(--accent-green)' }}>🚰</div>
              <div className="about-link-text">
                <div className="about-link-title">TYI Faucet</div>
                <div className="about-link-url">universalgasframework.com/faucets</div>
              </div>
              <div className="about-link-arrow">↗</div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
