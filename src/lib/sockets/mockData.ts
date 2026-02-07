import type { AssetMetadata } from "@/types/asset";
import type { Trade } from "@/types/trade";
import type { Holder } from "@/types/holder";
import type { TrendingToken } from "@/types/trending";
import { TradeType } from "@/types/trade";
import { generateId } from "@/lib/utils";

const mockAddresses = [
  "0xc3a14b2e8f9d6a7c1e5b0f3d8a2c9e7b4d6f1ae741",
  "0x8b2f9c4d1e7a3b6f0d5c8e2a9f4b7d3c1e6ad16e",
  "0xf4e72d8b1c9a3f6e0d5b7c4a2e8f1d9b3c6ea923",
  "0x1d9c4e7b2a8f3d6c0e5b9a1f7d4c8e2b3a6fb847",
  "0x6ea23f9c1d7b4e8a0c5d2f6b9a3e7c1d8f4bc5f1",
  "0xa7b31e8d4c9f2a6e0b5d7c3f1a8e4b9d2c6e9d2e",
  "0x3fc84a9e1d7b2c6f0e5a8d3b9f4c7e1a2d6be416",
  "0x9d1a2e7c4b8f3a6d0c5e9b1f7a4d8c2e3b6ff732",
  "0x2eb54c8a1d9f3e7b0a5d6c2f8e4b9a1d3c7ed894",
  "0x5ca71d9e4b8a2f6c0e3d7b5a9f1c8e4d2a6bb163",
];

export const mockAsset: AssetMetadata = {
  id: generateId(),
  tokenName: "BULLA",
  tokenSymbol: "BULLA",
  pairAddress: "0x1234567890abcdef1234567890abcdef12345678",
  tokenAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
  networkId: 1,
  price: 0.021196,
  priceChange24h: -27.7,
  volume24h: 15_370_000,
  marketCap: 5_940_000,
  liquidity: 527_590,
  holdersCount: 58_685,
  supply: 280_000_000,
  age: "245d, 10h",
  buyPressure: -0.2,
  imageUrl: "/token-bulla.png",
  buys24h: 2100,
  sells24h: 2000,
  buyVolume24h: 7_670_000,
  sellVolume24h: 7_690_000,
  volumeChange24h: 356.68,
};

const generateMockTrade = (index: number): Trade => {
  const isBuy = Math.random() > 0.45;
  const basePrice = 0.021196;
  const priceVariation = (Math.random() - 0.5) * 0.001;
  const amount = Math.random() * 2_000_000;
  const price = basePrice + priceVariation;

  return {
    id: generateId(),
    type: isBuy ? TradeType.BUY : TradeType.SELL,
    price,
    amount,
    totalUsd: price * amount,
    traderAddress: mockAddresses[index % mockAddresses.length],
    timestamp: Date.now() - index * 2000,
    confirmed: true,
  };
};

export const generateInitialTrades = (count = 30): Trade[] =>
  Array.from({ length: count }, (_, i) => generateMockTrade(i));

export const generateNewTrade = (): Trade => ({
  id: generateId(),
  type: Math.random() > 0.45 ? TradeType.BUY : TradeType.SELL,
  price: 0.021196 + (Math.random() - 0.5) * 0.001,
  amount: Math.random() * 2_000_000,
  totalUsd: 0,
  traderAddress: mockAddresses[Math.floor(Math.random() * mockAddresses.length)],
  timestamp: Date.now(),
  confirmed: Math.random() > 0.3,
});

export const mockHolders: Holder[] = [
  { id: generateId(), address: mockAddresses[0], balance: 28_000_000, percentage: 10.0, valueUsd: 593_488 },
  { id: generateId(), address: mockAddresses[1], balance: 14_000_000, percentage: 5.0, valueUsd: 296_744 },
  { id: generateId(), address: mockAddresses[2], balance: 8_400_000, percentage: 3.0, valueUsd: 178_046 },
  { id: generateId(), address: mockAddresses[3], balance: 5_600_000, percentage: 2.0, valueUsd: 118_697 },
  { id: generateId(), address: mockAddresses[4], balance: 4_200_000, percentage: 1.5, valueUsd: 89_023 },
  { id: generateId(), address: mockAddresses[5], balance: 2_800_000, percentage: 1.0, valueUsd: 59_349 },
  { id: generateId(), address: mockAddresses[6], balance: 2_240_000, percentage: 0.8, valueUsd: 47_479 },
  { id: generateId(), address: mockAddresses[7], balance: 1_680_000, percentage: 0.6, valueUsd: 35_609 },
  { id: generateId(), address: mockAddresses[8], balance: 1_400_000, percentage: 0.5, valueUsd: 29_674 },
  { id: generateId(), address: mockAddresses[9], balance: 1_120_000, percentage: 0.4, valueUsd: 23_740 },
];

export const mockTrending: TrendingToken[] = [
  { id: generateId(), name: "TRUMP", symbol: "TRUMP", price: 702_770_000, priceChange24h: 2.93, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "WHYPE", symbol: "WHYPE", price: 357_900_000, priceChange24h: 2.46, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "BFS", symbol: "BFS", price: 87_380_000, priceChange24h: 35.1, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "AntHunter", symbol: "ANTI", price: 205_890, priceChange24h: 1.3, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "pippin", symbol: "PIP", price: 188_740_000, priceChange24h: 12.25, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "REKTOBER", symbol: "REKT", price: 334_970, priceChange24h: 8.42, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "SOLANA", symbol: "SOL", price: 124_500_000, priceChange24h: -1.85, imageUrl: "/token-placeholder.png", networkId: 1 },
  { id: generateId(), name: "BONK", symbol: "BONK", price: 45_200_000, priceChange24h: 5.67, imageUrl: "/token-placeholder.png", networkId: 1 },
];
