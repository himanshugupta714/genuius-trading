export interface AssetMetadata {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  pairAddress: string;
  tokenAddress: string;
  networkId: number;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holdersCount: number;
  supply: number;
  age: string;
  buyPressure: number;
  imageUrl: string;
  buys24h: number;
  sells24h: number;
  buyVolume24h: number;
  sellVolume24h: number;
  volumeChange24h: number;
}

export interface AssetStoreState {
  asset: AssetMetadata | null;
  loading: boolean;
  error: string | null;
  setAsset: (asset: AssetMetadata) => void;
  updatePrice: (price: number, priceChange24h: number) => void;
  updateMetadata: (partial: Partial<AssetMetadata>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}
