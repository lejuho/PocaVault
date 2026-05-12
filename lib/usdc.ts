'use client'

import {
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAssociatedTokenAddress,
  getAccount,
} from '@solana/spl-token'
import { Connection, PublicKey, Transaction, clusterApiUrl } from '@solana/web3.js'

// Circle's official Solana devnet USDC
export const USDC_DEVNET_MINT = new PublicKey('4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU')
export const USDC_DECIMALS = 6

export async function transferUSDC(
  wallet: any,
  toAddress: string,
  amountUsd: number
): Promise<string> {
  if (!wallet.publicKey || !wallet.signTransaction) {
    throw new Error('Wallet not connected')
  }

  const connection = new Connection(clusterApiUrl('devnet'), 'confirmed')
  const from = wallet.publicKey
  const to = new PublicKey(toAddress)

  const fromAta = await getAssociatedTokenAddress(USDC_DEVNET_MINT, from)
  const toAta = await getAssociatedTokenAddress(USDC_DEVNET_MINT, to)

  const tx = new Transaction()

  // Create recipient's USDC account if it doesn't exist
  try {
    await getAccount(connection, toAta)
  } catch {
    tx.add(
      createAssociatedTokenAccountInstruction(from, toAta, to, USDC_DEVNET_MINT)
    )
  }

  const amount = Math.floor(amountUsd * 10 ** USDC_DECIMALS)
  tx.add(createTransferInstruction(fromAta, toAta, from, amount))

  tx.feePayer = from
  const { blockhash } = await connection.getLatestBlockhash()
  tx.recentBlockhash = blockhash

  const signed = await wallet.signTransaction(tx)
  const sig = await connection.sendRawTransaction(signed.serialize())
  await connection.confirmTransaction(sig, 'confirmed')

  return sig
}