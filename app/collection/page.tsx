'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { fetchPocasForOwner, PocaAsset } from '@/lib/fetch-pocas'
import { Loader2, ImageOff } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Listing, getListing, listPoca, unlistPoca } from '@/lib/listings'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

export default function Collection() {
  const wallet = useWallet()
  const [pocas, setPocas] = useState<PocaAsset[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!wallet.publicKey) return
    setLoading(true)
    setError('')
    fetchPocasForOwner(wallet.publicKey.toString())
      .then(setPocas)
      .catch((e) => setError(e.message || 'Failed to fetch'))
      .finally(() => setLoading(false))
  }, [wallet.publicKey])

  if (!wallet.connected) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
        <div className="mx-auto max-w-5xl text-center pt-24">
          <h1 className="text-4xl font-bold mb-4">My Collection</h1>
          <p className="text-zinc-400 mb-8">Connect wallet to view your photocards</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">My Collection</h1>
            <p className="text-zinc-400 mt-2">
              {loading ? 'Loading...' : `${pocas.length} photocard${pocas.length === 1 ? '' : 's'} on Solana`}
            </p>
          </div>
          <Link href="/register">
            <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
              Register New
            </Button>
          </Link>
        </div>

        {error && (
          <Card className="bg-red-950 border-red-900 mb-6">
            <CardContent className="pt-6 text-red-300">{error}</CardContent>
          </Card>
        )}

        {loading && (
          <div className="flex justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-pink-400" />
          </div>
        )}

        {!loading && pocas.length === 0 && !error && (
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="pt-12 pb-12 text-center text-zinc-400">
              <p className="mb-4">No photocards yet</p>
              <Link href="/register">
                <Button variant="outline">Register your first</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pocas.map((poca) => (
  <PocaCard
    key={poca.address}
    poca={poca}
    sellerAddress={wallet.publicKey?.toString() || ''}
  />
))}
        </div>
      </div>
    </main>
  )
}

function PocaCard({ poca, sellerAddress }: { poca: PocaAsset; sellerAddress: string }) {
  const [listing, setListing] = useState<Listing | null>(getListing(poca.address))
  const [showDialog, setShowDialog] = useState(false)
  const [price, setPrice] = useState('')

  const explorerUrl =
    'https://explorer.solana.com/address/' + poca.address + '?cluster=devnet'

  function handleList() {
    const p = parseFloat(price)
    if (isNaN(p) || p <= 0) return
    listPoca(poca.address, p, sellerAddress)
    setListing(getListing(poca.address))
    setShowDialog(false)
    setPrice('')
  }

  function handleUnlist() {
    unlistPoca(poca.address)
    setListing(null)
  }

  return (
    <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-pink-500/50 transition-colors">
      <div className="aspect-[3/4] bg-zinc-950 relative overflow-hidden">
        {poca.imageDataUrl ? (
          <img src={poca.imageDataUrl} alt={poca.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-700">
            <ImageOff className="h-12 w-12" />
          </div>
        )}
        <Badge className="absolute top-2 right-2 bg-zinc-950/80 backdrop-blur">{poca.serial}</Badge>
        {listing && (
          <Badge className="absolute top-2 left-2 bg-pink-500/90 backdrop-blur">
            ${listing.price}
          </Badge>
        )}
      </div>
      <CardContent className="pt-4 space-y-1">
        <p className="text-xs text-pink-400 font-medium uppercase tracking-wider">{poca.group}</p>
        <p className="font-bold">{poca.member}</p>
        <p className="text-sm text-zinc-400">{poca.album}</p>
        <a href={explorerUrl} target="_blank" rel="noreferrer"
          className="text-xs text-zinc-500 hover:text-pink-400 block pt-2 font-mono truncate">
          {poca.address.slice(0, 8)}...{poca.address.slice(-6)}
        </a>
        <div className="pt-3">
          {listing ? (
            <Button variant="outline" size="sm" className="w-full" onClick={handleUnlist}>
              Unlist (${listing.price})
            </Button>
          ) : (
            <Button size="sm" className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
              onClick={() => setShowDialog(true)}>
              List for Sale
            </Button>
          )}
        </div>
      </CardContent>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle>List {poca.member} for sale</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <Label>Price (USDC)</Label>
              <Input type="number" placeholder="50" value={price}
                onChange={(e) => setPrice(e.target.value)} className="mt-2" />
            </div>
            <Button onClick={handleList} className="w-full bg-gradient-to-r from-pink-500 to-purple-600">
              Confirm Listing
            </Button>
            <p className="text-xs text-zinc-500">
              Phase 1: Off-chain listing record. Phase 2: On-chain escrow via Metaplex Core transfer plugin.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}