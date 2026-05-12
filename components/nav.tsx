'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { WalletButton } from '@/components/wallet-button'
import { Badge } from '@/components/ui/badge'

export function Nav() {
  const pathname = usePathname()
  const links = [
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/swap', label: 'Swap' },
    { href: '/collection', label: 'My Collection' },
    { href: '/register', label: 'Register' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800 bg-zinc-950 sticky top-0 z-10">
      <Link href="/" className="flex items-center gap-3 group">
  <div className="h-7 w-7 rounded-md holo-text bg-conic from-pink-400 via-purple-400 to-cyan-300"
    style={{
      background: 'conic-gradient(from 180deg, #ff6ec7, #c084fc, #67e8f9, #bef264, #fcd34d, #ff6ec7)'
    }}
  />
  <span className="font-display text-xl tracking-tight">PocaVault</span>
  <Badge variant="outline" className="ml-1 font-mono text-[10px] tracking-widest">DEVNET</Badge>
</Link>
      <div className="flex items-center gap-6">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={
              'text-sm transition-colors ' +
              (pathname === l.href ? 'text-pink-400' : 'text-zinc-400 hover:text-zinc-100')
            }
          >
            {l.label}
          </Link>
        ))}
        <WalletButton />
      </div>
    </nav>
  )
}