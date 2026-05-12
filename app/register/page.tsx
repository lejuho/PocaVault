'use client'

import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { mintPoca } from '@/lib/mint'

export default function Register() {
  const wallet = useWallet()
  const router = useRouter()
  const [form, setForm] = useState({ group: '', member: '', album: '', serial: '' })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageDataUrl, setImageDataUrl] = useState('')
  const [minting, setMinting] = useState(false)
  const [assetAddress, setAssetAddress] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0]
  if (!file) return
  setImageFile(file)
  const reader = new FileReader()
  reader.onload = () => setImageDataUrl(reader.result as string)
  reader.readAsDataURL(file)
}

  async function handleMint() {
  if (!wallet.connected) return setError('Connect wallet first')
  if (!imageFile || !form.group || !form.member || !form.album || !form.serial) {
    return setError('Fill all fields and upload photo')
  }
  setMinting(true)
  setError('')
  try {
    const result = await mintPoca(wallet, { ...form, imageFile })
    setAssetAddress(result.address)
  } catch (e: any) {
    setError(e.message || 'Mint failed')
  } finally {
    setMinting(false)
  }
}

  if (assetAddress) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
        <div className="mx-auto max-w-2xl">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-3xl text-pink-400">Minted ✨</CardTitle>
              <CardDescription>Your photocard is now on Solana Devnet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-zinc-400">Asset Address</Label>
                <p className="font-mono text-sm break-all">{assetAddress}</p>
              </div>
                <a href={"https://explorer.solana.com/address/" + assetAddress + "?cluster=devnet"}
  target="_blank"
  rel="noreferrer"
  className="text-pink-400 underline block"
>
  View on Solana Explorer
</a>
              <div className="flex gap-2 pt-4">
                <Button onClick={() => router.push('/collection')}>Go to Collection</Button>
                <Button variant="outline" onClick={() => {
                  setAssetAddress('')
                  setForm({ group: '', member: '', album: '', serial: '' })
                  setImageDataUrl('')
                }}>Mint Another</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold mb-2">Register a Photocard</h1>
        <p className="text-zinc-400 mb-8">
          Tokenize your K-pop photocard on Solana. Self-attested vault, Phase 1.
        </p>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="space-y-4 pt-6">
            <div>
              <Label>Photo</Label>
              <Input type="file" accept="image/*" onChange={handleImage} className="mt-2" />
              {imageDataUrl && (
                <img src={imageDataUrl} alt="preview" className="mt-4 max-h-64 rounded border border-zinc-800" />
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Group</Label>
                <Input placeholder="aespa" value={form.group}
                  onChange={(e) => setForm({ ...form, group: e.target.value })} className="mt-2" />
              </div>
              <div>
                <Label>Member</Label>
                <Input placeholder="Karina" value={form.member}
                  onChange={(e) => setForm({ ...form, member: e.target.value })} className="mt-2" />
              </div>
              <div>
                <Label>Album / Edition</Label>
                <Input placeholder="Armageddon" value={form.album}
                  onChange={(e) => setForm({ ...form, album: e.target.value })} className="mt-2" />
              </div>
              <div>
                <Label>Serial</Label>
                <Input placeholder="POB-001" value={form.serial}
                  onChange={(e) => setForm({ ...form, serial: e.target.value })} className="mt-2" />
              </div>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button onClick={handleMint} disabled={minting || !wallet.connected} className="w-full">
              {minting ? 'Minting...' : 'Mint Photocard NFT'}
            </Button>
            {!wallet.connected && (
              <p className="text-amber-400 text-sm">Connect wallet first</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}