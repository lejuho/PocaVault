
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Lock, Globe, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">

      <section className="mx-auto max-w-5xl px-8 py-24 text-center">
        <Badge variant="outline" className="mb-6">Seoulana × Frontier Hackathon</Badge>
        <h1 className="text-6xl font-bold tracking-tight mb-6">
          Tokenized K-pop photocards,<br />
          <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            with global liquidity.
          </span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
          Collector Crypt cracked Pokémon on Solana — doing $124M/month.
          We&apos;re bringing the same primitive to K-pop&apos;s $5B+ photocard market.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/marketplace">
  <Button size="lg" variant="outline">Browse Marketplace</Button>
</Link>
          <Link href="/register">
    <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
      Register a Photocard
    </Button>
  </Link>
  <Link href="/collection">
    <Button size="lg" variant="outline">My Collection</Button>
  </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-8 pb-24 grid grid-cols-3 gap-6">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <Lock className="h-8 w-8 mb-2 text-pink-400" />
            <CardTitle>Authenticated</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Every poca is registered on-chain with serial, group, and edition metadata.
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <Globe className="h-8 w-8 mb-2 text-purple-400" />
            <CardTitle>Global</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Korean limited-edition pocas, accessible to fans in LA, Tokyo, São Paulo.
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <Zap className="h-8 w-8 mb-2 text-yellow-400" />
            <CardTitle>Solana-Native</CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-400">
            Sub-cent mint cost, instant transfer. Photocards trade like memes, settle like equities.
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
