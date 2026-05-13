'use client'

const GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || 'https://gateway.pinata.cloud'

export async function uploadFileToPinata(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch('/api/upload-file', {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`File upload failed: ${err}`)
  }

  const data = await res.json()
  return data.uri
}

export async function uploadJsonToPinata(json: object): Promise<string> {
  const res = await fetch('/api/upload-json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(json),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`JSON upload failed: ${err}`)
  }

  const data = await res.json()
  return data.uri
}

export function ipfsToHttp(uri: string | null | undefined): string {
  if (!uri) return ''
  if (uri.startsWith('ipfs://')) {
    return `${GATEWAY}/ipfs/${uri.replace('ipfs://', '')}`
  }
  return uri
}
