'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getAllListings, markPendingRelease, Listing } from '@/lib/listings'
import { transferUSDC } from '@/lib/usdc'
import { ipfsToHttp } from '@/lib/pinata'
import { ImageOff, Loader2 } from 'lucide-react'
import { AddressLink } from '@/components/address-link'

export default function Marketplace() {
  const wallet = useWallet()
  const [listings, setListings] = useState<Listing[]>([])
  const [buying, setBuying] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'active' | 'sold'>('active')

  function refresh() {
    const all = getAllListings().sort((a, b) => b.listedAt - a.listedAt)
    setListings(all)
  }

  useEffect(() => { refresh() }, [])

  async function handleBuy(listing: Listing) {
    if (!wallet.connected || !wallet.publicKey) {
      setError('Connect wallet first')
      return
    }
    if (wallet.publicKey.toString() === listing.seller) {
      setError("You can't buy your own listing")
      return
    }
    setBuying(listing.address)
    setError('')
    try {
      const sig = await transferUSDC(wallet, listing.seller, listing.price)
      markPendingRelease(listing.address, wallet.publicKey.toString(), sig)
      refresh()
    } catch (e: any) {
      setError(e.message || 'Payment failed')
    } finally {
      setBuying(null)
    }
  }

  const activeListings = listings.filter((l) => l.status !== 'sold')
  const soldListings = listings.filter((l) => l.status === 'sold')
  const displayed = filter === 'active' ? activeListings : soldListings

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="font-display text-5xl font-light tracking-tight">Marketplace</h1>
          <p className="text-zinc-400 mt-2">
            {filter === 'active' ? activeListings.length : soldListings.length}{' '}
            photocard{displayed.length === 1 ? '' : 's'} {filter === 'active' ? 'listed' : 'settled'}
          </p>
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as 'active' | 'sold')} className="mb-8">
          <TabsList className="bg-card border border-white/10">
            <TabsTrigger value="active">
              Active <span className="ml-2 text-zinc-500">{activeListings.length}</span>
            </TabsTrigger>
            <TabsTrigger value="sold">
              Sold <span className="ml-2 text-zinc-500">{soldListings.length}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {error && (
          <Card className="bg-card border-white/10 overflow-hidden holo-shimmer transition-all hover:border-white/30 hover:-translate-y-1 duration-300">
            <CardContent className="pt-6 text-red-300">{error}</CardContent>
          </Card>
        )}

        {displayed.length === 0 ? (
          <Card className="bg-card border-white/10">
            <CardContent className="pt-12 pb-12 text-center text-zinc-400">
              <p className="mb-4">
                {filter === 'active' ? 'No active listings' : 'No sales yet'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayed.map((l) => {
              const isOwn = wallet.publicKey?.toString() === l.seller
              const isBuying = buying === l.address
              const imageUrl = ipfsToHttp(l.imageUri)

              return (
                <Card key={l.address} className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-pink-500/50 transition-colors">
                  <div className="aspect-[3/4] bg-zinc-950 relative overflow-hidden">
                    {imageUrl ? (
                      <img src={imageUrl} alt={l.member} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700">
                        <ImageOff className="h-12 w-12" />
                      </div>
                    )}
                    <Badge className="absolute top-2 left-2 bg-pink-500/90 backdrop-blur text-base px-3 py-1">
                      ${l.price}
                    </Badge>
                    <Badge className="absolute top-2 right-2 bg-zinc-950/80 backdrop-blur">
                      {l.serial}
                    </Badge>
                    {l.status === 'pending_release' && (
                      <Badge className="absolute bottom-2 right-2 bg-amber-500/90 backdrop-blur">
                        Pending Release
                      </Badge>
                    )}
                    {l.status === 'sold' && (
                      <Badge className="absolute bottom-2 right-2 bg-green-500/90 backdrop-blur">
                        Sold
                      </Badge>
                    )}
                  </div>
                  <CardContent className="pt-4 space-y-1">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-mono">
                      {l.group}
                    </p>
                    <p className="font-display text-lg leading-tight">{l.member}</p>
                    <p className="text-xs text-zinc-500">{l.album}</p>
                    <div className="pt-1">
                      <AddressLink address={l.address} />
                    </div>
                    <div className="text-xs text-zinc-500 pt-1">
                      Seller: <AddressLink address={l.seller} />
                    </div>
                    {l.status === 'active' && (
                      <Button
                        className="w-full mt-3 bg-gradient-to-r from-pink-500 to-purple-600"
                        size="sm"
                        disabled={isOwn || isBuying || !wallet.connected}
                        onClick={() => handleBuy(l)}
                      >
                        {isBuying ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Paying...</>
                        ) : isOwn ? 'Your listing' : `Buy for $${l.price}`}
                      </Button>
                    )}
                    {l.status === 'pending_release' && (
                      <div className="text-xs text-amber-400 pt-2">
                        Paid by {l.buyer ? <AddressLink address={l.buyer} /> : 'buyer'}. Awaiting release.
                      </div>
                    )}
                    {l.status === 'sold' && (
                      <div className="text-xs text-green-400 pt-2">
                        Settled on-chain.
                      </div>
                    )}
                    {l.paymentTx && (
                      <div className="text-xs pt-1">
                        Payment: <AddressLink address={l.paymentTx} type="tx" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
