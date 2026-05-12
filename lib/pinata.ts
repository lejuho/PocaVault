'use client'

const JWT = process.env.NEXT_PUBLIC_PINATA_JWT
const GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'https://gateway.pinata.cloud'

export async function uploadFileToPinata(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
    method: 'POST',
    headers: { Authorization: `Bearer ${JWT}` },
    body: formData,
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Pinata file upload failed: ${err}`)
  }

  const data = await res.json()
  return `ipfs://${data.IpfsHash}`
}

export async function uploadJsonToPinata(json: object): Promise<string> {
  const res = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${JWT}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ pinataContent: json }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Pinata JSON upload failed: ${err}`)
  }

  const data = await res.json()
  return `ipfs://${data.IpfsHash}`
}

export function ipfsToHttp(uri: string | null | undefined): string {
  if (!uri) return ''
  if (uri.startsWith('ipfs://')) {
    return `${GATEWAY}/ipfs/${uri.replace('ipfs://', '')}`
  }
  return uri
}