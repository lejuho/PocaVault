'use client'

export interface Listing {
  address: string
  price: number // USDC
  seller: string
  listedAt: number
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

export function listPoca(address: string, price: number, seller: string) {
  const all = getAllListings().filter((l) => l.address !== address)
  all.push({ address, price, seller, listedAt: Date.now() })
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function unlistPoca(address: string) {
  const all = getAllListings().filter((l) => l.address !== address)
  localStorage.setItem(KEY, JSON.stringify(all))
}