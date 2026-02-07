// Codex API TypeScript Types
import type { Variables } from "graphql-request";

// ============ Response Types ============

export interface TokenPrice {
  priceUsd: string;
  timestamp: string;
  address: string;
}

export interface TokenInfo {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  info?: {
    circulatingSupply?: string;
    totalSupply?: string;
    imageThumbUrl?: string;
  };
}

export interface TokenFilterResult {
  volume24: string;
  liquidity: string;
  marketCap: string;
  change24: string;
  high24: string;
  low24: string;
  buyCount24: number;
  sellCount24: number;
  txnCount24: number;
  holders?: number;
  createdAt: number;
  token: TokenInfo;
}

export interface GetCompleteTokenDataResponse {
  getTokenPrices: TokenPrice[];
  filterTokens: {
    results: TokenFilterResult[];
  };
}

// ============ Query Variables Types ============

export interface TokenInput {
  address: string;
  networkId: number;
}

// For queries that need just address and networkId
export interface CompleteTokenDataVariables extends Variables, TokenInput {}

// For queries that need an array of inputs
export interface TokenPricesVariables extends Variables {
  inputs: TokenInput[];
}
