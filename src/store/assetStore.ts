import { create } from "zustand";
import type { AssetStoreState } from "@/types/asset";

const useAssetStore = create<AssetStoreState>((set) => ({
  asset: null,
  loading: true,
  error: null,

  setAsset: (asset) => set({ asset, loading: false, error: null }),

  updatePrice: (price, priceChange24h) =>
    set((state) => {
      if (!state.asset) return state;
      return { asset: { ...state.asset, price, priceChange24h } };
    }),

  updateMetadata: (partial) =>
    set((state) => {
      if (!state.asset) return state;
      return { asset: { ...state.asset, ...partial } };
    }),

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
}));

export default useAssetStore;
