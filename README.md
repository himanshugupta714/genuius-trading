# Crypto Asset Tracker

Real-time cryptocurrency token tracker built with Next.js and the Codex API.

## Features

- Live token price and stats display
- Trending tokens bar with real-time updates
- Trades table with virtual scrolling
- Top holders view
- Responsive design

## Tech Stack

- **Next.js 16** - React framework
- **Tailwind CSS v4** - Styling
- **Zustand** - State management
- **React Query** - Data fetching
- **Codex SDK** - Blockchain data

## Setup

1. Install dependencies:
   ```bash
   yarn install
   ```

2. Create `.env.local` with your Codex API key:
   ```
   NEXT_PUBLIC_CODEX_API_KEY=your_api_key_here
   ```

3. Run the development server:
   ```bash
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start dev server |
| `yarn build` | Production build |
| `yarn start` | Start production server |
| `yarn lint` | Run ESLint |


