import { create } from "zustand";
import type { HoldersStoreState } from "@/types/holder";

const useHoldersStore = create<HoldersStoreState>((set) => ({
  holders: [],
  loading: true,

  setHolders: (holders) => set({ holders, loading: false }),

  updateHolder: (address, partial) =>
    set((state) => ({
      holders: state.holders.map((holder) =>
        holder.address === address ? { ...holder, ...partial } : holder
      ),
    })),

  setLoading: (loading) => set({ loading }),
}));

export default useHoldersStore;
