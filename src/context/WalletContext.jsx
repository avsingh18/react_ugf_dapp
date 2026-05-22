import { createContext, useContext, useState, useCallback } from 'react'
import { ethers } from 'ethers'

const WalletContext = createContext(null)

const BASE_SEPOLIA_RPC = 'https://sepolia.base.org'
const BASE_SEPOLIA_CHAIN_ID = '84532'
const TYI_MOCK_USD = 'TYI_MOCK_USD'

export function WalletProvider({ children }) {
  const [wallet, setWallet] = useState(null)
  const [address, setAddress] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [balance, setBalance] = useState('0')
  const [txHistory, setTxHistory] = useState([])
  const [provider, setProvider] = useState(null)

  const connectWithPrivateKey = useCallback(async (privateKey) => {
    try {
      const rpcProvider = new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC)
      const signer = new ethers.Wallet(privateKey, rpcProvider)
      const addr = await signer.getAddress()
      const bal = await rpcProvider.getBalance(addr)

      setProvider(rpcProvider)
      setWallet(signer)
      setAddress(addr)
      setBalance(ethers.formatEther(bal))
      setIsConnected(true)

      return { success: true, address: addr }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [])

  const disconnect = useCallback(() => {
    setWallet(null)
    setAddress('')
    setIsConnected(false)
    setBalance('0')
    setProvider(null)
  }, [])

  const addTx = useCallback((tx) => {
    setTxHistory(prev => [tx, ...prev])
  }, [])

  const shortenAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <WalletContext.Provider value={{
      wallet,
      address,
      isConnected,
      balance,
      provider,
      txHistory,
      connectWithPrivateKey,
      disconnect,
      addTx,
      shortenAddress,
      BASE_SEPOLIA_CHAIN_ID,
      TYI_MOCK_USD,
      BASE_SEPOLIA_RPC,
    }}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used within WalletProvider')
  return ctx
}
