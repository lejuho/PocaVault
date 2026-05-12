'use client'

import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { create, mplCore } from '@metaplex-foundation/mpl-core'
import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters'
import { generateSigner } from '@metaplex-foundation/umi'

export interface PocaMetadata {
  group: string
  member: string
  album: string
  serial: string
  imageDataUrl: string
}

export async function mintPoca(wallet: any, metadata: PocaMetadata) {
  const umi = createUmi('https://api.devnet.solana.com')
    .use(mplCore())
    .use(walletAdapterIdentity(wallet))

  const asset = generateSigner(umi)
  const name = `${metadata.group} - ${metadata.member} (${metadata.album})`

  await create(umi, {
    asset,
    name,
    uri: `https://pocavault.app/metadata/${asset.publicKey.toString()}.json`,
    plugins: [
      {
        type: 'Attributes',
        attributeList: [
          { key: 'group', value: metadata.group },
          { key: 'member', value: metadata.member },
          { key: 'album', value: metadata.album },
          { key: 'serial', value: metadata.serial },
          { key: 'vault_status', value: 'self_attested_v1' },
        ],
      },
    ],
  }).sendAndConfirm(umi)

  localStorage.setItem(
    `poca:${asset.publicKey.toString()}:image`,
    metadata.imageDataUrl
  )

  return asset.publicKey.toString()
}