# PocaVault

> Tokenized K-pop photocards on Solana, with global liquidity and on-chain authenticity.

**Submitted to Seoulana × Frontier Hackathon (May 2026)**

Collector Crypt validated the tokenized collectibles primitive on Solana with $124M monthly Pokémon RWA volume. PocaVault extends the same primitive to K-pop photocards — a structurally isomorphic but globally unserved $5B+ market.

## Demo

- **Live**: [deployment URL — 비디오 끝나면 vercel deploy하고 채워라]
- **Video**: [Loom URL]
- **Submission**: Solana Frontier Hackathon, Korea track

## What It Does

1. **Register** — Owner uploads photo + metadata (group, member, album, serial) and mints a Metaplex Core NFT on Solana Devnet. All metadata stored on-chain via Attributes plugin.
2. **Collection** — Display owned photocards fetched directly from Solana via `fetchAssetsByOwner`. Each card links to Solana Explorer.
3. **Marketplace** — List photocards with USDC price. Other fans browse globally and buy.

## Why Solana

- **Sub-cent mint cost** — Photocards range $5–$5,000. Ethereum gas would exceed floor prices. Solana mint ≈ $0.001.
- **Global liquidity** — Korean limited drops accessible to fans in LA, Tokyo, São Paulo without shipping or customs.
- **Validated RWA category** — Solana Foundation actively pushing collectibles RWA narrative. We extend a proven model into an empty vertical.

## Architecture

| Layer | Implementation |
|---|---|
| NFT Standard | Metaplex Core |
| Network | Solana Devnet → Mainnet Q3 2026 |
| Metadata | On-chain via Attributes plugin |
| Frontend | Next.js 16 + Tailwind + shadcn/ui |
| Wallet | wallet-adapter (Phantom, Solflare) |
| Indexing | Direct RPC `fetchAssetsByOwner` |
| Image hosting (Phase 1) | Browser localStorage |
| Image hosting (Phase 2) | IPFS via Pinata |
| Settlement (Phase 2) | USDC via Solana Pay + escrow PDA |

## Vault Roadmap

- **Phase 1 (now)**: Self-attested vault. Owner attests photocard, mints NFT. Reputation-based — Collector Crypt's earliest model.
- **Phase 2 (Q3 2026)**: Distributed custodian network. Verified K-pop goods shops in Hongdae, Gangnam, Myeongdong onboarded as DePIN-style vault nodes.
- **Phase 3 (2027)**: Institutional vault via CJ Logistics / Hanjin partnership. Insurance underwriting.

## Run Locally

```bash
git clone <repo>
cd pocavault
npm install
npm run dev
```

Visit `http://localhost:3000`. Connect Phantom (Devnet mode) and get SOL from https://faucet.solana.com.

## Built In 5 Hours

Solo submission for Seoulana × Rocketpunch Frontier Side Track. Hour-by-hour:
- H1: Next.js + wallet adapter + landing
- H2: Mint flow (Metaplex Core)
- H3: Collection + Marketplace
- H4: About page + Vault narrative
- H5: Demo video + submission

## License

MIT