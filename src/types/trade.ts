export enum TradeType {
  BUY = "buy",
  SELL = "sell",
}

export interface Trade {
  id: string;
  type: TradeType;
  price: number;
  amount: number;
  totalUsd: number;
  traderAddress: string;
  timestamp: number;
  confirmed: boolean;
}

export interface TradesStoreState {
  trades: Trade[];
  loading: boolean;
  newTradeIds: Set<string>;
  isInitialLoad: boolean;
  addTrade: (trade: Trade) => void;
  addTrades: (trades: Trade[]) => void;
  setTrades: (trades: Trade[]) => void;
  confirmTrade: (id: string) => void;
  setLoading: (loading: boolean) => void;
  isNewTrade: (id: string) => boolean;
}
