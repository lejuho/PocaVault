'use client'

import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowRightLeft, ImageOff } from 'lucide-react'
import { getAllSwaps, SwapProposal, acceptSwap, completeSwap, cancelSwap } from '@/lib/swaps'
import { transferPocaNft } from '@/lib/nft-transfer'
import { fetchPocasForOwner, PocaAsset } from '@/lib/fetch-pocas'
import { ipfsToHttp } from '@/lib/pinata'
import { AddressLink } from '@/components/address-link'

export default function SwapPage() {
  const wallet = useWallet()
  const [swaps, setSwaps] = useState<SwapProposal[]>([])
  const [myPocas, setMyPocas] = useState<PocaAsset[]>([])
  const [working, setWorking] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<'open' | 'history'>('open')

  function refresh() {
    setSwaps(getAllSwaps().sort((a, b) => b.createdAt - a.createdAt))
  }

  useEffect(() => { refresh() }, [])

  useEffect(() => {
    if (!wallet.publicKey) { setMyPocas([]); return }
    fetchPocasForOwner(wallet.publicKey.toString()).then(setMyPocas).catch(() => {})
  }, [wallet.publicKey])

  const myAddress = wallet.publicKey?.toString() || ''
  const myNftSet = new Set(myPocas.map((p) => p.address))

  const wantingMyNft = swaps.filter((s) =>
    s.status === 'open' && myNftSet.has(s.wantedNft) && s.proposerAddress !== myAddress
  )
  const myProposals = swaps.filter((s) => s.proposerAddress === myAddress)
  const openProposals = swaps.filter((s) =>
    s.status === 'open' && s.proposerAddress !== myAddress && !myNftSet.has(s.wantedNft)
  )
  const myHistory = swaps.filter((s) =>
    (s.status === 'accepted' || s.status === 'completed') &&
    (s.proposerAddress === myAddress || s.accepterAddress === myAddress)
  )
  const globalHistory = swaps.filter((s) => s.status === 'completed')

  async function handleAccept(p: SwapProposal) {
    if (!wallet.connected || !wallet.publicKey) return setError('Connect wallet')
    if (!myNftSet.has(p.wantedNft)) return setError("You don't own the requested NFT")
    setWorking(p.id); setError('')
    try {
      const sig = await transferPocaNft(wallet, p.wantedNft, p.proposerAddress)
      acceptSwap(p.id, wallet.publicKey.toString(), sig)
      refresh()
    } catch (e: any) {
      setError(e.message || 'Transfer failed')
    } finally {
      setWorking(null)
    }
  }

  async function handleComplete(p: SwapProposal) {
    if (!wallet.connected || !p.accepterAddress) return
    setWorking(p.id); setError('')
    try {
      const sig = await transferPocaNft(wallet, p.proposerNft, p.accepterAddress)
      completeSwap(p.id, sig)
      refresh()
    } catch (e: any) {
      setError(e.message || 'Transfer failed')
    } finally {
      setWorking(null)
    }
  }

  function handleCancel(id: string) { cancelSwap(id); refresh() }

  return (
    <main className="min-h-screen bg-atmos p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-5xl font-light tracking-tight mb-2">Swap Board</h1>
        <p className="text-zinc-400 mb-12 max-w-2xl">
          Korean fandom&apos;s native trading culture, on-chain. K-pop fans don&apos;t just buy —
          they trade photocards 1-for-1 across Twitter and Naver Cafe.
          K Wave Media and WAVIST can&apos;t do this. PocaVault can.
        </p>

        {error && (
          <Card className="bg-red-950 border-red-900 mb-6">
            <CardContent className="pt-6 text-red-300">{error}</CardContent>
          </Card>
        )}

        <Tabs value={tab} onValueChange={(v) => setTab(v as 'open' | 'history')} className="mb-8">
          <TabsList className="bg-card border border-white/10">
            <TabsTrigger value="open">
              Open <span className="ml-2 text-zinc-500">
                {swaps.filter((s) => s.status === 'open').length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="history">
              History <span className="ml-2 text-zinc-500">{globalHistory.length}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {tab === 'open' && (
          <>
            {wallet.connected && wantingMyNft.length > 0 && (
              <section className="mb-12">
                <div className="flex items-baseline gap-3 mb-6">
                  <h2 className="font-display text-2xl font-light">Wanting your photocard</h2>
                  <Badge className="bg-pink-500 text-white">{wantingMyNft.length}</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {wantingMyNft.map((p) => (
                    <SwapCard
                      key={p.id}
                      proposal={p}
                      perspective="accepter"
                      onAction={() => handleAccept(p)}
                      working={working === p.id}
                    />
                  ))}
                </div>
              </section>
            )}

            {wallet.connected && myProposals.length > 0 && (
              <section className="mb-12">
                <h2 className="font-display text-2xl font-light mb-6">Your proposals</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myProposals.map((p) => (
                    <SwapCard
                      key={p.id}
                      proposal={p}
                      perspective="proposer"
                      onAction={
                        p.status === 'accepted' ? () => handleComplete(p) : () => handleCancel(p.id)
                      }
                      working={working === p.id}
                    />
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="font-display text-2xl font-light mb-6">
                Open swaps <span className="text-zinc-500">— {openProposals.length}</span>
              </h2>
              {openProposals.length === 0 ? (
                <Card className="bg-card border-white/10">
                  <CardContent className="pt-12 pb-12 text-center text-zinc-400">
                    <p className="mb-4">No open swaps right now</p>
                    <Link href="/collection">
                      <Button variant="outline">Propose from your collection</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {openProposals.map((p) => (
                    <SwapCard key={p.id} proposal={p} perspective="viewer" />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {tab === 'history' && (
          <>
            {wallet.connected && myHistory.length > 0 && (
              <section className="mb-12">
                <h2 className="font-display text-2xl font-light mb-6">Your swap history</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myHistory.map((p) => (
                    <SwapCard key={p.id} proposal={p} perspective="viewer" />
                  ))}
                </div>
              </section>
            )}
            <section>
              <h2 className="font-display text-2xl font-light mb-6">
                Recent completed swaps
              </h2>
              {globalHistory.length === 0 ? (
                <Card className="bg-card border-white/10">
                  <CardContent className="pt-12 pb-12 text-center text-zinc-400">
                    No completed swaps yet
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {globalHistory.map((p) => (
                    <SwapCard key={p.id} proposal={p} perspective="viewer" />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  )
}

function SwapCard({
  proposal, perspective, onAction, working,
}: {
  proposal: SwapProposal
  perspective: 'proposer' | 'accepter' | 'viewer'
  onAction?: () => void
  working?: boolean
}) {
  return (
    <Card className="bg-card border-white/10 overflow-hidden holo-shimmer hover:border-white/30 transition-all">
      <CardContent className="p-6">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
          <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2">Offering</p>
            <div className="aspect-[3/4] bg-zinc-950 rounded-lg overflow-hidden mb-3">
              {proposal.proposerImageUri ? (
                <img src={ipfsToHttp(proposal.proposerImageUri)} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-700">
                  <ImageOff className="h-8 w-8" />
                </div>
              )}
            </div>
            <p className="text-[10px] text-pink-300 uppercase tracking-widest">{proposal.proposerGroup}</p>
            <p className="font-display text-lg leading-tight">{proposal.proposerMember}</p>
            <p className="text-xs text-zinc-500">{proposal.proposerAlbum}</p>
          </div>

          <ArrowRightLeft className="h-7 w-7 text-zinc-600" strokeWidth={1.2} />

          <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2">Wanting</p>
            <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3 bg-zinc-950">
              {proposal.wantedImageUri ? (
                <img
                  src={ipfsToHttp(proposal.wantedImageUri)}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center border border-dashed border-white/15 rounded-lg">
                  <p className="text-xs text-zinc-500 text-center px-2">
                    {proposal.wantedMember || 'Specific NFT'}
                  </p>
                </div>
              )}
            </div>
            {proposal.wantedGroup && (
              <p className="text-[10px] text-purple-300 uppercase tracking-widest">{proposal.wantedGroup}</p>
            )}
            {proposal.wantedMember && (
              <p className="font-display text-lg leading-tight">{proposal.wantedMember}</p>
            )}
            {proposal.wantedAlbum && (
              <p className="text-xs text-zinc-500 mt-1">{proposal.wantedAlbum}</p>
            )}
            <div className="mt-1">
              <AddressLink address={proposal.wantedNft} />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="text-xs text-zinc-500">
            By <AddressLink address={proposal.proposerAddress} />
          </div>
          {proposal.status === 'open' && <Badge variant="outline">Open</Badge>}
          {proposal.status === 'accepted' && <Badge className="bg-amber-500/90 text-zinc-950">Accepted</Badge>}
          {proposal.status === 'completed' && <Badge className="bg-green-500/90 text-zinc-950">Completed ✓</Badge>}
        </div>

        {perspective === 'accepter' && proposal.status === 'open' && (
          <Button
            onClick={onAction}
            disabled={working}
            className="w-full mt-4 bg-white text-zinc-950 hover:bg-zinc-200"
          >
            {working ? 'Sending NFT...' : 'Accept (Send my NFT)'}
          </Button>
        )}
        {perspective === 'proposer' && proposal.status === 'open' && (
          <Button onClick={onAction} variant="outline" className="w-full mt-4">
            Cancel proposal
          </Button>
        )}
        {perspective === 'proposer' && proposal.status === 'accepted' && (
          <Button
            onClick={onAction}
            disabled={working}
            className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-zinc-950"
          >
            {working ? 'Releasing...' : 'Release my NFT (complete swap)'}
          </Button>
        )}

        {proposal.accepterNftReceivedTx && (
          <div className="text-xs pt-3">
            Accept tx: <AddressLink address={proposal.accepterNftReceivedTx} type="tx" />
          </div>
        )}
        {proposal.completedTx && (
          <div className="text-xs pt-1">
            Release tx: <AddressLink address={proposal.completedTx} type="tx" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
