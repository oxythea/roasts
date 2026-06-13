# 🧠⚡ MardRisk Savage Roast Bot

A premium dark-mode chat interface that savage-roasts your financial decisions — in Armenian!

## Tech Stack
- **React 18** + Vite
- **Tailwind CSS** — dark obsidian theme, purple/fuchsia neon accents
- **Zero backend** — 100% client-side string-matching engine

## Features
- 🎭 Animated glowing brain avatar with pulse indicator
- ⌛ 1.2s "counting your coins..." loading bubble
- 🎯 Keyword matching engine across 8 financial categories
- 📋 Copy Roast button per message
- 🔥 Shake animation on every bot response
- 💬 Quick-prompt chips for instant testing
- 🌌 Ambient purple glow background
- 📱 Fully responsive (mobile-first)

## Roast Categories
| Category | Keywords |
|---|---|
| iPhone / Phone | iphone, apple, հеռախос… |
| Crypto | bitcoin, eth, nft, crypto… |
| Loans | loan, вarк, credit, debt… |
| Shopping | sale, discount, wildberries… |
| Salary | salary, boss, raise, paycheck… |
| Cars | bmw, mercedes, leasing… |
| Restaurants | wolt, coffee, delivery… |
| Investments | etf, stock, passive income… |

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Customization

All roasts live in the `ROAST_DB` constant inside `src/MardRiskBot.jsx`.  
Add new categories or roast strings freely — no API keys needed!
