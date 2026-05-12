'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { fetchPocaByAddress, fetchPocasForOwner, PocaAsset } from '@/lib/fetch-pocas'
import { ArrowRightLeft, Loader2, ImageOff } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Listing, getListing, listPoca, markSold, unlistPoca } from '@/lib/listings'
import { transferPocaNft } from '@/lib/nft-transfer'
import { createSwapProposal } from '@/lib/swaps'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { AddressLink } from '@/components/address-link'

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
          <h1 className="font-display text-5xl font-light tracking-tight">My Collection</h1>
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
              wallet={wallet}
            />
          ))}
        </div>
      </div>
    </main>
  )
}


function PocaCard({ poca, sellerAddress, wallet }: { poca: PocaAsset; sellerAddress: string; wallet: any }) {
  const [rawListing, setRawListing] = useState<Listing | null>(getListing(poca.address))
  const [showDialog, setShowDialog] = useState(false)
  const [price, setPrice] = useState('')
  const [releasing, setReleasing] = useState(false)
  const [showSwapDialog, setShowSwapDialog] = useState(false)
  const [wantedNft, setWantedNft] = useState('')
  const [wantedGroup, setWantedGroup] = useState('')
  const [wantedMember, setWantedMember] = useState('')
  const [wantedPreview, setWantedPreview] = useState<PocaAsset | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)
  const listing = rawListing && rawListing.seller === sellerAddress ? rawListing : null

  useEffect(() => {
    if (!showSwapDialog || !wantedNft.trim() || wantedNft.length < 32) {
      setWantedPreview(null)
      setPreviewLoading(false)
      return
    }

    let cancelled = false
    setPreviewLoading(true)
    const timer = setTimeout(() => {
      fetchPocaByAddress(wantedNft.trim())
        .then((p) => {
          if (cancelled) return
          setWantedPreview(p)
          if (p) {
            setWantedGroup(p.group)
            setWantedMember(p.member)
          }
        })
        .finally(() => {
          if (!cancelled) setPreviewLoading(false)
        })
    }, 500)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [wantedNft, showSwapDialog])

  function handleList() {
    const p = parseFloat(price)
    if (isNaN(p) || p <= 0) return
    listPoca({
      address: poca.address,
      price: p,
      seller: sellerAddress,
      group: poca.group,
      member: poca.member,
      album: poca.album,
      serial: poca.serial,
      imageUri: poca.imageDataUrl || '',
    })
    setRawListing(getListing(poca.address))
    setShowDialog(false)
    setPrice('')
  }

  function handleUnlist() {
    unlistPoca(poca.address)
    setRawListing(null)
  }

  async function handleRelease() {
    if (!listing?.buyer) return
    setReleasing(true)
    try {
      const sig = await transferPocaNft(wallet, poca.address, listing.buyer)
      markSold(poca.address, sig)
      setRawListing(getListing(poca.address))
    } catch (e: any) {
      alert('Transfer failed: ' + (e.message || e))
    } finally {
      setReleasing(false)
    }
  }

  function handleProposeSwap() {
    if (!wantedNft.trim()) return
    createSwapProposal({
      proposerAddress: sellerAddress,
      proposerNft: poca.address,
      proposerGroup: poca.group,
      proposerMember: poca.member,
      proposerAlbum: poca.album,
      proposerSerial: poca.serial,
      proposerImageUri: poca.imageDataUrl || '',
      wantedNft: wantedNft.trim(),
      wantedGroup: wantedGroup.trim() || wantedPreview?.group,
      wantedMember: wantedMember.trim() || wantedPreview?.member,
      wantedAlbum: wantedPreview?.album,
      wantedSerial: wantedPreview?.serial,
      wantedImageUri: wantedPreview?.imageDataUrl || '',
    })
    setShowSwapDialog(false)
    setWantedNft('')
    setWantedGroup('')
    setWantedMember('')
    setWantedPreview(null)
    alert('Swap proposal created. View on /swap')
  }

  return (
    <Card className="bg-card border-white/10 overflow-hidden holo-shimmer transition-all hover:border-white/30 hover:-translate-y-1 duration-300">
      <div className="aspect-[3/4] bg-zinc-950 relative overflow-hidden">
        {poca.imageDataUrl ? (
          <img src={poca.imageDataUrl} alt={poca.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-700">
            <ImageOff className="h-12 w-12" />
          </div>
        )}
        <Badge className="absolute top-2 right-2 border-white/20 bg-zinc-950/85 text-zinc-50 shadow-lg backdrop-blur">
          {poca.serial}
        </Badge>
        {listing && (
          <Badge className="absolute top-2 left-2 bg-pink-500/90 backdrop-blur">
            ${listing.price}
          </Badge>
        )}
      </div>
      <CardContent className="pt-4 space-y-1">
        <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-mono">
          {poca.group}
        </p>
        <p className="font-display text-lg leading-tight">{poca.member}</p>
        <p className="text-xs text-zinc-500">{poca.album}</p>
        <div className="pt-2">
          <AddressLink address={poca.address} />
        </div>
        {!listing && (
          <div className="pt-3 grid grid-cols-2 gap-2">
            <Button
              size="sm"
              className="bg-white text-zinc-950 hover:bg-zinc-200"
              onClick={() => setShowDialog(true)}
            >
              List
            </Button>
            <Button size="sm" variant="outline" onClick={() => setShowSwapDialog(true)}>
              <ArrowRightLeft className="h-3 w-3 mr-1" />Swap
            </Button>
          </div>
        )}
        {listing && (
          <div className="pt-3">
            {listing.status === 'active' && (
              <Button variant="outline" size="sm" className="w-full" onClick={handleUnlist}>
                Unlist (${listing.price})
              </Button>
            )}
            {listing.status === 'pending_release' && (
              <Button
                size="sm"
                className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950"
                onClick={() => handleRelease()}
                disabled={releasing}
              >
                {releasing ? 'Releasing...' : 'Release NFT to Buyer'}
              </Button>
            )}
            {listing.status === 'sold' && (
              <Badge className="w-full justify-center bg-green-600/80">Sold ✓</Badge>
            )}
          </div>
        )}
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

      <Dialog open={showSwapDialog} onOpenChange={setShowSwapDialog}>
        <DialogContent className="bg-card border-white/10 text-zinc-100">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-light">Propose a Swap</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="text-sm text-zinc-400 p-3 rounded-md border border-white/10 bg-white/5">
              Offering: <span className="text-pink-300">{poca.group}</span> {poca.member}{' '}
              <span className="text-zinc-500">({poca.album})</span>
            </div>
            <div>
              <Label>Wanted NFT Address</Label>
              <Input
                placeholder="Paste asset address"
                value={wantedNft}
                onChange={(e) => setWantedNft(e.target.value)}
                className="mt-2 font-mono text-xs"
              />
              <p className="text-xs text-zinc-500 mt-1">
                Specific Metaplex Core asset you want to receive
              </p>
            </div>
            {previewLoading && (
              <p className="text-xs text-zinc-500">Fetching from Solana...</p>
            )}
            {wantedPreview && (
              <div className="flex gap-3 p-3 rounded-md border border-pink-400/30 bg-pink-500/5">
                {wantedPreview.imageDataUrl && (
                  <img
                    src={wantedPreview.imageDataUrl}
                    alt=""
                    className="w-16 h-20 object-cover rounded"
                  />
                )}
                <div className="text-sm">
                  <p className="text-[10px] text-pink-300 uppercase tracking-widest">
                    {wantedPreview.group}
                  </p>
                  <p className="font-display text-lg leading-tight">{wantedPreview.member}</p>
                  <p className="text-xs text-zinc-500">
                    {wantedPreview.album} · {wantedPreview.serial}
                  </p>
                </div>
              </div>
            )}
            {!previewLoading && wantedNft.length > 30 && !wantedPreview && (
              <p className="text-xs text-amber-400">
                NFT not found or not a PocaVault asset. You can still propose manually.
              </p>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Wanted Group</Label>
                <Input
                  placeholder="aespa"
                  value={wantedGroup}
                  onChange={(e) => setWantedGroup(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label className="text-xs">Wanted Member</Label>
                <Input
                  placeholder="Karina"
                  value={wantedMember}
                  onChange={(e) => setWantedMember(e.target.value)}
                  className="mt-2"
                />
              </div>
            </div>
            <Button onClick={handleProposeSwap} className="w-full bg-white text-zinc-950 hover:bg-zinc-200">
              Propose Swap
            </Button>
            <p className="text-xs text-zinc-500">
              Phase 1: 2-step (accepter sends first, proposer releases). Phase 2: atomic via Solana escrow program.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
