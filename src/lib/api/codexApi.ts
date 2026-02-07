import type { GetCompleteTokenDataResponse } from "@/types/codex";
import type { AssetMetadata } from "@/types/asset";
import type { TrendingToken } from "@/types/trending";

/**
 * Fetch complete token data via API route
 */
export async function fetchTokenData(
  tokenAddress: string,
  networkId: number
): Promise<GetCompleteTokenDataResponse> {
  const response = await fetch(
    `/api/token?address=${encodeURIComponent(tokenAddress)}&networkId=${networkId}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch token data");
  }

  return response.json();
}

/**
 * Fetch trending tokens via API route
 */
export async function fetchTrendingTokens(
  networkId: number,
  limit: number = 10
): Promise<TrendingToken[]> {
  const response = await fetch(`/api/trending?networkId=${networkId}&limit=${limit}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to fetch trending tokens");
  }

  interface TrendingResponse {
    filterTokens: {
      results: Array<{
        volume24: string;
        liquidity: string;
        marketCap: string;
        change24: string;
        token: {
          address: string;
          name: string;
          symbol: string;
          info?: {
            imageThumbUrl?: string;
          };
        };
      }>;
    };
  }

  const data: TrendingResponse = await response.json();

  return data.filterTokens.results.map((result, index) => {
    const rawChange = parseFloat(result.change24 || "0");
    const priceChange24h = Math.abs(rawChange) > 500 ? 0 : rawChange;

    return {
      id: result.token.address,
      rank: index + 1,
      name: result.token.name,
      symbol: result.token.symbol,
      price: parseFloat(result.marketCap || "0") / 1e9,
      priceChange24h,
      volume24h: parseFloat(result.volume24 || "0"),
      imageUrl: result.token.info?.imageThumbUrl || "",
      networkId,
    };
  });
}

/**
 * Transform Codex API response to AssetMetadata format
 */
export function transformToAssetMetadata(
  data: GetCompleteTokenDataResponse,
  tokenAddress: string,
  networkId: number
): AssetMetadata | null {
  const tokenData = data.filterTokens?.results?.[0];
  const priceData = data.getTokenPrices?.[0];

  if (!tokenData) {
    return null;
  }

  const price = parseFloat(priceData?.priceUsd || "0");
  const createdAt = tokenData.createdAt;
  const age = calculateAge(createdAt);

  const rawChange = parseFloat(tokenData.change24 || "0");  
  const priceChange24h = Math.abs(rawChange) > 500 ? 0 : rawChange;

  return {
    id: tokenData.token.address,
    tokenName: tokenData.token.name,
    tokenSymbol: tokenData.token.symbol,
    pairAddress: tokenData.token.address,
    tokenAddress: tokenData.token.address,
    networkId,
    price,
    priceChange24h,
    volume24h: parseFloat(tokenData.volume24 || "0"),
    marketCap: parseFloat(tokenData.marketCap || "0"),
    liquidity: parseFloat(tokenData.liquidity || "0"),
    holdersCount: tokenData.holders || 0,
    supply: parseFloat(
      tokenData.token.info?.circulatingSupply || tokenData.token.info?.totalSupply || "0"
    ),
    age,
    buyPressure: calculateBuyPressure(tokenData.buyCount24, tokenData.sellCount24),
    imageUrl: tokenData.token.info?.imageThumbUrl || "",
    buys24h: tokenData.buyCount24,
    sells24h: tokenData.sellCount24,
    buyVolume24h:
      parseFloat(tokenData.volume24 || "0") * (tokenData.buyCount24 / (tokenData.txnCount24 || 1)),
    sellVolume24h:
      parseFloat(tokenData.volume24 || "0") * (tokenData.sellCount24 / (tokenData.txnCount24 || 1)),
    volumeChange24h: 0,
  };
}

/**
 * Calculate buy pressure percentage
 */
function calculateBuyPressure(buyCount: number, sellCount: number): number {
  const total = buyCount + sellCount;
  if (total === 0) return 0;
  return ((buyCount / total) * 100 - 50) / 50;
}

/**
 * Calculate token age string from timestamp
 */
function calculateAge(createdAt: number): string {
  const ageMs = Date.now() - createdAt * 1000;
  const days = Math.floor(ageMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ageMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) {
    return `${days}d ${hours}h`;
  }
  return `${hours}h`;
}
