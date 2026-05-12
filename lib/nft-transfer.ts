'use client'

import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { transferV1, mplCore } from '@metaplex-foundation/mpl-core'
import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters'
import { publicKey } from '@metaplex-foundation/umi'

export async function transferPocaNft(
  wallet: any,
  assetAddress: string,
  toAddress: string
): Promise<string> {
  const umi = createUmi('https://api.devnet.solana.com')
    .use(mplCore())
    .use(walletAdapterIdentity(wallet))

  const result = await transferV1(umi, {
    asset: publicKey(assetAddress),
    newOwner: publicKey(toAddress),
  }).sendAndConfirm(umi)

  return Buffer.from(result.signature).toString('hex')
}