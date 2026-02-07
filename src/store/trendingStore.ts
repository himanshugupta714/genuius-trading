import { create } from "zustand";
import type { TrendingStoreState } from "@/types/trending";

const useTrendingStore = create<TrendingStoreState>((set) => ({
  tokens: [],
  loading: true,

  setTokens: (tokens) => set({ tokens, loading: false }),

  updateTokenPrice: (id, price, priceChange24h) =>
    set((state) => ({
      tokens: state.tokens.map((token) =>
        token.id === id ? { ...token, price, priceChange24h } : token
      ),
    })),

  setLoading: (loading) => set({ loading }),
}));

export default useTrendingStore;
