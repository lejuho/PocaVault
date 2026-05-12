'use client'

import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { create, mplCore } from '@metaplex-foundation/mpl-core'
import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters'
import { generateSigner } from '@metaplex-foundation/umi'
import { uploadFileToPinata, uploadJsonToPinata } from './pinata'

export interface PocaMetadata {
  group: string
  member: string
  album: string
  serial: string
  imageFile: File
}

export interface MintResult {
  address: string
  imageUri: string
  metadataUri: string
}

export async function mintPoca(wallet: any, metadata: PocaMetadata): Promise<MintResult> {
  // 1. Upload image to IPFS
  const imageUri = await uploadFileToPinata(metadata.imageFile)

  // 2. Build Metaplex-compatible metadata JSON
  const name = `${metadata.group} - ${metadata.member} (${metadata.album})`
  const metadataJson = {
    name,
    description: `${metadata.group} ${metadata.member} photocard from ${metadata.album}. Serial: ${metadata.serial}. Tokenized via PocaVault.`,
    image: imageUri,
    attributes: [
      { trait_type: 'Group', value: metadata.group },
      { trait_type: 'Member', value: metadata.member },
      { trait_type: 'Album', value: metadata.album },
      { trait_type: 'Serial', value: metadata.serial },
      { trait_type: 'Vault Status', value: 'self_attested_v1' },
    ],
    properties: {
      files: [{ uri: imageUri, type: metadata.imageFile.type }],
      category: 'image',
    },
  }

  // 3. Upload metadata JSON to IPFS
  const metadataUri = await uploadJsonToPinata(metadataJson)

  // 4. Mint NFT with real IPFS URI
  const umi = createUmi('https://api.devnet.solana.com')
    .use(mplCore())
    .use(walletAdapterIdentity(wallet))

  const asset = generateSigner(umi)

  await create(umi, {
    asset,
    name,
    uri: metadataUri.replace('ipfs://', 'https://gateway.pinata.cloud/ipfs/'),
    plugins: [
      {
        type: 'Attributes',
        attributeList: [
          { key: 'group', value: metadata.group },
          { key: 'member', value: metadata.member },
          { key: 'album', value: metadata.album },
          { key: 'serial', value: metadata.serial },
          { key: 'vault_status', value: 'self_attested_v1' },
          { key: 'image_ipfs', value: imageUri },
        ],
      },
    ],
  }).sendAndConfirm(umi)

  return {
    address: asset.publicKey.toString(),
    imageUri,
    metadataUri,
  }
}