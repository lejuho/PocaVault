'use client'

export interface SwapProposal {
  id: string
  proposerAddress: string
  proposerNft: string
  // proposer NFT snapshot
  proposerGroup: string
  proposerMember: string
  proposerAlbum: string
  proposerSerial: string
  proposerImageUri: string
  // wanted NFT
  wantedNft: string
  wantedGroup?: string
  wantedMember?: string
  wantedAlbum?: string
  wantedSerial?: string
  wantedImageUri?: string
  // lifecycle
  status: 'open' | 'accepted' | 'completed'
  createdAt: number
  accepterAddress?: string
  accepterNftReceivedTx?: string
  completedTx?: string
}

const KEY = 'pocavault:swaps'

export function getAllSwaps(): SwapProposal[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function createSwapProposal(
  input: Omit<SwapProposal, 'id' | 'createdAt' | 'status'>
): SwapProposal {
  const all = getAllSwaps()
  const proposal: SwapProposal = {
    ...input,
    id: 'swap_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
    createdAt: Date.now(),
    status: 'open',
  }
  all.push(proposal)
  localStorage.setItem(KEY, JSON.stringify(all))
  return proposal
}

export function cancelSwap(id: string) {
  const all = getAllSwaps().filter((s) => s.id !== id)
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function acceptSwap(id: string, accepterAddress: string, transferTx: string) {
  const all = getAllSwaps()
  const idx = all.findIndex((s) => s.id === id)
  if (idx === -1) return
  all[idx] = {
    ...all[idx],
    status: 'accepted',
    accepterAddress,
    accepterNftReceivedTx: transferTx,
  }
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function completeSwap(id: string, completedTx: string) {
  const all = getAllSwaps()
  const idx = all.findIndex((s) => s.id === id)
  if (idx === -1) return
  all[idx] = { ...all[idx], status: 'completed', completedTx }
  localStorage.setItem(KEY, JSON.stringify(all))
}
