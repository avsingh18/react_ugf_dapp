import { UGFClient } from '@tychilabs/ugf-testnet-js'

let clientInstance = null

export function getUGFClient() {
  if (!clientInstance) {
    clientInstance = new UGFClient()
  }
  return clientInstance
}

export async function authenticateWallet(client, wallet) {
  await client.auth.login(wallet)
}

export async function getQuote(client, wallet, txObject) {
  const quote = await client.quote.get({
    payer_address: wallet.address,
    tx_object: JSON.stringify(txObject),
  })
  return quote
}

export async function settlePayment(client, quote, wallet) {
  await client.payment.x402.execute({
    quote,
    signer: wallet,
  })
}

export async function executeTransaction(client, quote, wallet, buildTx) {
  const { userTxHash } = await client.chains.evm.sponsorAndExecute(
    quote.digest,
    wallet,
    buildTx,
  )
  return userTxHash
}

export async function fullGaslessTransaction(wallet, txObject, buildTx) {
  const client = getUGFClient()

  await authenticateWallet(client, wallet)

  const quote = await getQuote(client, wallet, txObject)

  await settlePayment(client, quote, wallet)

  const txHash = await executeTransaction(client, quote, wallet, buildTx)

  return {
    txHash,
    digest: quote.digest,
    settlementAmount: quote.settlement_amount,
  }
}
