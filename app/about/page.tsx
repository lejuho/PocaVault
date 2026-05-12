import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Lock, Globe, Zap, Shield, MapPin, Building2 } from 'lucide-react'

export default function About() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-4xl px-8 py-16">
        <Badge variant="outline" className="mb-4">Seoulana × Frontier Hackathon</Badge>
        <h1 className="text-5xl font-bold mb-4">
          The K-pop photocard market is{' '}
          <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            broken.
          </span>
        </h1>
        <p className="text-xl text-zinc-400 mb-12">
          Globally beloved. Locally fragmented. Authenticated by Instagram screenshots.
          PocaVault rebuilds the rails on Solana.
        </p>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">The Market</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-pink-400">$5B+</p>
                <p className="text-sm text-zinc-400 mt-1">K-pop photocard secondary market</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-purple-400">$124M</p>
                <p className="text-sm text-zinc-400 mt-1">Monthly Pokémon RWA volume on Solana (Aug 2025)</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-yellow-400">100M+</p>
                <p className="text-sm text-zinc-400 mt-1">Global K-pop fans</p>
              </CardContent>
            </Card>
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Collector Crypt validated the tokenized collectibles primitive on Solana with $124M monthly volume — Pokémon cards.
            K-pop photocards are structurally isomorphic: limited editions, fan-driven scarcity, global demand, rampant counterfeits.
            But the market remains locked behind Korean Twitter, Naver Cafe, and offline meetups in Hongdae.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Why Solana</h2>
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <Zap className="h-6 w-6 mb-3 text-yellow-400" />
                <h3 className="font-bold mb-2">Sub-cent mint cost</h3>
                <p className="text-sm text-zinc-400">
                  Photocards range $5–$5,000. Ethereum gas would eat the floor entirely. Solana mint = $0.001.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <Globe className="h-6 w-6 mb-3 text-purple-400" />
                <h3 className="font-bold mb-2">Global liquidity</h3>
                <p className="text-sm text-zinc-400">
                  Korean limited drops reach fans in LA, Tokyo, São Paulo instantly. No shipping, no customs ambiguity.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6">
                <Shield className="h-6 w-6 mb-3 text-pink-400" />
                <h3 className="font-bold mb-2">Validated category</h3>
                <p className="text-sm text-zinc-400">
                  Solana Foundation actively pushing RWA collectibles narrative. We extend the proven model to an empty vertical.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Vault Roadmap</h2>
          <div className="space-y-4">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6 flex gap-4">
                <Lock className="h-6 w-6 text-pink-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold">Phase 1 — Self-Attested Vault</h3>
                    <Badge variant="secondary">Live today</Badge>
                  </div>
                  <p className="text-sm text-zinc-400">
                    Owner attests their photocard with photo, serial, and edition metadata. NFT mints on Solana Devnet via Metaplex Core.
                    Reputation-based, similar to Collector Crypt's earliest model.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6 flex gap-4">
                <MapPin className="h-6 w-6 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold">Phase 2 — Distributed Custodian Network</h3>
                    <Badge variant="outline">Q3 2026</Badge>
                  </div>
                  <p className="text-sm text-zinc-400">
                    Verified K-pop goods shops in Hongdae, Gangnam, Myeongdong onboarded as DePIN-style custodian nodes.
                    Drop off your card, get vault attestation. Mint cost subsidized by listing fee.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="pt-6 flex gap-4">
                <Building2 className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold">Phase 3 — Institutional Vault</h3>
                    <Badge variant="outline">2027</Badge>
                  </div>
                  <p className="text-sm text-zinc-400">
                    Logistics partnerships (CJ Logistics, Hanjin) for centralized high-value vault. Insurance underwriting.
                    Brink's-equivalent for Korean collectibles.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Architecture</h2>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="pt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">NFT Standard</span>
                <span className="font-mono">Metaplex Core</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Network</span>
                <span className="font-mono">Solana Devnet (Mainnet Q3 2026)</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Metadata</span>
                <span className="font-mono">Attributes plugin (on-chain)</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Royalty</span>
                <span className="font-mono">Configurable (Phase 2)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Settlement</span>
                <span className="font-mono">USDC via Solana Pay (Phase 2)</span>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="text-center py-12 border-t border-zinc-800">
          <h2 className="text-3xl font-bold mb-4">Tokenize your first photocard</h2>
          <Link href="/register">
            <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600">
              Start now
            </Button>
          </Link>
        </section>
      </div>
    </main>
  )
}