import { useEffect, useState } from 'react'

export default function Splash() {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('INITIALIZING UGF ENGINE...')
  const [isFading, setIsFading] = useState(false)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const statuses = [
      'CONNECTING TO BASE SEPOLIA...',
      'ROUTING TYI MOCK USD...',
      'BYPASSING GAS REQUIREMENTS...',
      'READY FOR REMOTE TRANSACTIONS'
    ]
    
    let currentStatus = 0
    let currentProgress = 0
    
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15
      if (currentProgress > 100) currentProgress = 100
      
      setProgress(currentProgress)
      
      if (currentProgress > 25 && currentStatus === 0) {
        currentStatus++
        setStatus(statuses[currentStatus])
      } else if (currentProgress > 50 && currentStatus === 1) {
        currentStatus++
        setStatus(statuses[currentStatus])
      } else if (currentProgress > 85 && currentStatus === 2) {
        currentStatus++
        setStatus(statuses[currentStatus])
      }
      
      if (currentProgress >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setIsFading(true)
          setTimeout(() => setIsDone(true), 600)
        }, 800)
      }
    }, 200)
    
    return () => clearInterval(interval)
  }, [])

  if (isDone) return null

  return (
    <div className={`splash-screen ${isFading ? 'fade-out' : ''}`}>
      <div className="splash-logo-container">
        <div className="splash-logo-ring"></div>
        <div className="splash-logo-ring-2"></div>
        <div className="splash-logo-core">⚡</div>
      </div>
      
      <h1 className="splash-title">GaslessHub</h1>
      <p className="splash-subtitle">Powered by Universal Gas Framework</p>
      
      <div className="splash-progress-track">
        <div className="splash-progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="splash-status">{status}</div>
    </div>
  )
}
