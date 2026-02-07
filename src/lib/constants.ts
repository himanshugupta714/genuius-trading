/**
 * Application-wide constants and enums
 */

export enum NetworkId {
  BSC = 56,
  ETHEREUM = 1,
  POLYGON = 137,
  ARBITRUM = 42161,
  AVALANCHE = 43114,
  BASE = 8453,
}

export enum PollingInterval {
  TOKEN_DATA = 30000, // 30 seconds
  TRENDING = 60000, // 60 seconds
  MOCK_TRADES = 3000, // 3 seconds
}

export enum TabName {
  TRADES = "trades",
  HOLDERS = "holders",
  HISTORY = "history",
  TRADERS = "traders",
  EXITED = "exited",
}

export const DEFAULT_TOKEN = {
  ADDRESS: "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c", // WBNB
  NETWORK_ID: NetworkId.BSC,
  SYMBOL: "WBNB",
  NAME: "Wrapped BNB",
} as const;

export const NETWORK_NAMES: Record<NetworkId, string> = {
  [NetworkId.BSC]: "BSC",
  [NetworkId.ETHEREUM]: "Ethereum",
  [NetworkId.POLYGON]: "Polygon",
  [NetworkId.ARBITRUM]: "Arbitrum",
  [NetworkId.AVALANCHE]: "Avalanche",
  [NetworkId.BASE]: "Base",
};
