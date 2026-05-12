import { WalletButton } from '@/components/wallet-button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Lock, Globe, Zap } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-atmos">
      <section className="mx-auto max-w-6xl px-8 pt-24 pb-32">
        <Badge variant="outline" className="mb-8 font-mono text-xs tracking-widest uppercase">
          
        </Badge>

        <h1 className="font-display text-7xl md:text-8xl font-light leading-[0.95] tracking-tight mb-8 max-w-4xl">
          The K-pop photocard market,
          <br />
          <span className="italic holo-text font-normal">finally onchain.</span>
        </h1>

        <p className="text-lg text-zinc-400 max-w-xl mb-12 leading-relaxed">
          Collector Crypt cracked Pokémon on Solana — $124M monthly volume.
          We extend the same primitive to K-pop&apos;s $5B+ photocard market.
          Globally beloved, locally fragmented. Now traded fan-to-fan, settled in seconds.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href="/register">
            <Button size="lg" className="bg-white text-zinc-950 hover:bg-zinc-200 font-medium px-8">
              Tokenize a Photocard
            </Button>
          </Link>
          <Link href="/marketplace">
            <Button size="lg" variant="outline" className="px-8">
              Browse Marketplace
            </Button>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 pb-24 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#120a1c] p-8 rounded-2xl border border-white/10 holo-shimmer">
          <Zap className="h-5 w-5 mb-4 text-pink-300" strokeWidth={1.5} />
          <p className="font-display text-3xl mb-2">$0.001</p>
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Per mint</p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Photocards range $5–$5,000. Ethereum gas eats the floor. Solana doesn&apos;t.
          </p>
        </div>
        <div className="bg-[#120a1c] p-8 rounded-2xl border border-white/10 holo-shimmer">
          <Globe className="h-5 w-5 mb-4 text-purple-300" strokeWidth={1.5} />
          <p className="font-display text-3xl mb-2">100M+</p>
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Global fans</p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Korean limited drops reach LA, Tokyo, São Paulo instantly. No shipping. No customs.
          </p>
        </div>
        <div className="bg-[#120a1c] p-8 rounded-2xl border border-white/10 holo-shimmer">
          <Lock className="h-5 w-5 mb-4 text-cyan-300" strokeWidth={1.5} />
          <p className="font-display text-3xl mb-2">On-chain</p>
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Authenticity</p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Provenance, ownership, royalty enforced by Metaplex Core. No Naver Cafe screenshots.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 pb-32 border-t border-white/10 pt-16">
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-8">Market validation</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-2xl mb-2">Collector Crypt</p>
            <p className="text-sm text-zinc-400">$124M monthly volume on Solana. Pokémon RWA. Validated the category.</p>
          </div>
          <div>
            <p className="font-display text-2xl mb-2">K Wave Media</p>
            <p className="text-sm text-zinc-400">Solana mainnet, Q3 2026. Primary issuance layer for K-culture RWA.</p>
          </div>
          <div>
            <p className="font-display text-2xl mb-2">PocaVault</p>
            <p className="text-sm text-zinc-400 italic">The fan-to-fan secondary market layer. Claimed.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
