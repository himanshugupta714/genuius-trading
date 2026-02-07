export interface TrendingToken {
  id: string;
  name: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  imageUrl: string;
  networkId: number;
}

export interface TrendingStoreState {
  tokens: TrendingToken[];
  loading: boolean;
  setTokens: (tokens: TrendingToken[]) => void;
  updateTokenPrice: (id: string, price: number, priceChange24h: number) => void;
  setLoading: (loading: boolean) => void;
}
