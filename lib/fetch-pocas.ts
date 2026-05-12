'use client'

import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { fetchAssetsByOwner, mplCore } from '@metaplex-foundation/mpl-core'
import { publicKey } from '@metaplex-foundation/umi'

export interface PocaAsset {
  address: string
  name: string
  group: string
  member: string
  album: string
  serial: string
  vaultStatus: string
  imageDataUrl: string | null
}

export async function fetchPocasForOwner(ownerAddress: string): Promise<PocaAsset[]> {
  const umi = createUmi('https://api.devnet.solana.com').use(mplCore())

  const assets = await fetchAssetsByOwner(umi, publicKey(ownerAddress), {
    skipDerivePlugins: false,
  })

  return assets.map((asset) => {
    const attrs = asset.attributes?.attributeList || []
    const getAttr = (key: string) =>
      attrs.find((a) => a.key === key)?.value || ''

    const address = asset.publicKey.toString()
    const imageDataUrl =
      typeof window !== 'undefined'
        ? localStorage.getItem(`poca:${address}:image`)
        : null

    return {
      address,
      name: asset.name,
      group: getAttr('group'),
      member: getAttr('member'),
      album: getAttr('album'),
      serial: getAttr('serial'),
      vaultStatus: getAttr('vault_status'),
      imageDataUrl,
    }
  }).filter((p) => p.group) // PocaVault에서 mint한 것만 (group 속성 있음)
}