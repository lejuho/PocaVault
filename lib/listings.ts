'use client'

export interface Listing {
  address: string
  price: number
  seller: string
  listedAt: number
  status: 'active' | 'pending_release' | 'sold'
  buyer?: string
  paymentTx?: string
  releaseTx?: string
  // metadata snapshot
  group: string
  member: string
  album: string
  serial: string
  imageUri: string
}

const KEY = 'pocavault:listings'

export function getAllListings(): Listing[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function getListing(address: string): Listing | null {
  return getAllListings().find((l) => l.address === address) || null
}

export function listPoca(input: Omit<Listing, 'listedAt' | 'status'>) {
  const all = getAllListings().filter((l) => l.address !== input.address)
  all.push({ ...input, listedAt: Date.now(), status: 'active' })
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function unlistPoca(address: string) {
  const all = getAllListings().filter((l) => l.address !== address)
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function markPendingRelease(address: string, buyer: string, paymentTx: string) {
  const all = getAllListings()
  const idx = all.findIndex((l) => l.address === address)
  if (idx === -1) return
  all[idx] = { ...all[idx], status: 'pending_release', buyer, paymentTx }
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function markSold(address: string, releaseTx: string) {
  const all = getAllListings()
  const idx = all.findIndex((l) => l.address === address)
  if (idx === -1) return
  all[idx] = { ...all[idx], status: 'sold', releaseTx }
  localStorage.setItem(KEY, JSON.stringify(all))
}