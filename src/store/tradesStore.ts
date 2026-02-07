import { create } from "zustand";
import type { TradesStoreState } from "@/types/trade";

const MAX_TRADES = 100;
const ANIMATION_DURATION_MS = 800;

const useTradesStore = create<TradesStoreState>((set, get) => ({
  trades: [],
  loading: true,
  newTradeIds: new Set<string>(),
  isInitialLoad: true,

  addTrade: (trade) => {
    const { isInitialLoad } = get();

    set((state) => ({
      trades: [trade, ...state.trades].slice(0, MAX_TRADES),
      newTradeIds: isInitialLoad ? state.newTradeIds : new Set([...state.newTradeIds, trade.id]),
    }));

    if (!isInitialLoad) {
      setTimeout(() => {
        set((state) => {
          const next = new Set(state.newTradeIds);
          next.delete(trade.id);
          return { newTradeIds: next };
        });
      }, ANIMATION_DURATION_MS);
    }
  },

  addTrades: (trades) => {
    const { isInitialLoad } = get();
    const newIds = trades.map((trade) => trade.id);

    set((state) => ({
      trades: [...trades, ...state.trades].slice(0, MAX_TRADES),
      newTradeIds: isInitialLoad ? state.newTradeIds : new Set([...state.newTradeIds, ...newIds]),
    }));

    if (!isInitialLoad) {
      setTimeout(() => {
        set((state) => {
          const next = new Set(state.newTradeIds);
          newIds.forEach((id) => next.delete(id));
          return { newTradeIds: next };
        });
      }, ANIMATION_DURATION_MS);
    }
  },

  setTrades: (trades) =>
    set({
      trades,
      loading: false,
      isInitialLoad: false,
    }),

  confirmTrade: (id) =>
    set((state) => ({
      trades: state.trades.map((trade) =>
        trade.id === id ? { ...trade, confirmed: true } : trade
      ),
    })),

  setLoading: (loading) => set({ loading }),

  isNewTrade: (id) => get().newTradeIds.has(id),
}));

export default useTradesStore;
