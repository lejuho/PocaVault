'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getAllListings, Listing } from '@/lib/listings'
import { ImageOff } from 'lucide-react'

interface ListingWithImage extends Listing {
  imageDataUrl: string | null
}

export default function Marketplace() {
  const [listings, setListings] = useState<ListingWithImage[]>([])

  useEffect(() => {
    const all = getAllListings().map((l) => ({
      ...l,
      imageDataUrl: localStorage.getItem(`poca:${l.address}:image`),
    }))
    setListings(all.sort((a, b) => b.listedAt - a.listedAt))
  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Marketplace</h1>
          <p className="text-zinc-400 mt-2">
            {listings.length} photocard{listings.length === 1 ? '' : 's'} listed for sale
          </p>
        </div>

        {listings.length === 0 ? (
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="pt-12 pb-12 text-center text-zinc-400">
              <p className="mb-4">No active listings</p>
              <Link href="/collection">
                <Button variant="outline">List from your collection</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((l) => (
              <Card key={l.address} className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-pink-500/50 transition-colors">
                <div className="aspect-[3/4] bg-zinc-950 relative overflow-hidden">
                  {l.imageDataUrl ? (
                    <img src={l.imageDataUrl} alt="poca" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-700">
                      <ImageOff className="h-12 w-12" />
                    </div>
                  )}
                  <Badge className="absolute top-2 left-2 bg-pink-500/90 backdrop-blur text-base px-3 py-1">
                    ${l.price}
                  </Badge>
                </div>
                <CardContent className="pt-4 space-y-2">
                  <p className="text-xs text-zinc-500 font-mono truncate">
                    {l.address.slice(0, 8)}...{l.address.slice(-6)}
                  </p>
                  <p className="text-xs text-zinc-500">
                    Seller: {l.seller.slice(0, 4)}...{l.seller.slice(-4)}
                  </p>
                  <Button className="w-full mt-2 bg-gradient-to-r from-pink-500 to-purple-600" size="sm">
                    Buy with USDC
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}