'use client'

import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { fetchAsset, fetchAssetsByOwner, mplCore } from '@metaplex-foundation/mpl-core'
import { publicKey } from '@metaplex-foundation/umi'
import { ipfsToHttp } from './pinata'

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
    const imageIpfs = getAttr('image_ipfs')
    const imageDataUrl = imageIpfs ? ipfsToHttp(imageIpfs) : null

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

export async function fetchPocaByAddress(address: string): Promise<PocaAsset | null> {
  try {
    const umi = createUmi('https://api.devnet.solana.com').use(mplCore())
    const asset = await fetchAsset(umi, publicKey(address))
    const attrs = asset.attributes?.attributeList || []
    const getAttr = (key: string) =>
      attrs.find((a) => a.key === key)?.value || ''

    if (!getAttr('group')) return null

    return {
      address,
      name: asset.name,
      group: getAttr('group'),
      member: getAttr('member'),
      album: getAttr('album'),
      serial: getAttr('serial'),
      vaultStatus: getAttr('vault_status'),
      imageDataUrl: ipfsToHttp(getAttr('image_ipfs')) || null,
    }
  } catch {
    return null
  }
}
