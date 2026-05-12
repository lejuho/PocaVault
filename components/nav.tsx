'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { WalletButton } from '@/components/wallet-button'
import { Badge } from '@/components/ui/badge'

export function Nav() {
  const pathname = usePathname()
  const links = [
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/collection', label: 'My Collection' },
    { href: '/register', label: 'Register' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800 bg-zinc-950 sticky top-0 z-10">
      <Link href="/" className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600" />
        <span className="text-xl font-bold tracking-tight">PocaVault</span>
        <Badge variant="secondary" className="ml-2">Devnet</Badge>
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