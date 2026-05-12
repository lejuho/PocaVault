'use client'

import { useState, type MouseEvent } from 'react'
import { Check, ExternalLink } from 'lucide-react'

interface Props {
  address: string
  type?: 'asset' | 'tx'
  short?: boolean
  className?: string
}

export function AddressLink({ address, type = 'asset', short = true, className = '' }: Props) {
  const [copied, setCopied] = useState(false)
  const display = short ? `${address.slice(0, 6)}...${address.slice(-4)}` : address
  const explorerUrl =
    type === 'tx'
      ? `https://explorer.solana.com/tx/${address}?cluster=devnet`
      : `https://explorer.solana.com/address/${address}?cluster=devnet`

  function copy(e: MouseEvent) {
    e.stopPropagation()
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <span className={`inline-flex items-center gap-1 font-mono text-xs ${className}`}>
      <button
        onClick={copy}
        className="text-zinc-400 hover:text-zinc-100 transition-colors"
        title={copied ? 'Copied!' : 'Click to copy'}
        type="button"
      >
        {display}
      </button>
      {copied && <Check className="h-3 w-3 text-green-400" />}
      <a
        href={explorerUrl}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="p-1 rounded hover:bg-white/10 text-zinc-500 hover:text-pink-300 transition-colors"
        title="View on Solana Explorer"
      >
        <ExternalLink className="h-3 w-3" />
      </a>
    </span>
  )
}
