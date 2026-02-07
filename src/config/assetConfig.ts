export const panelTabs = [
  { id: "trades", label: "Trades" },
  { id: "position", label: "Position" },
  { id: "pools", label: "Pools" },
  { id: "holders", label: "Holders" },
  { id: "traders", label: "Traders" },
  { id: "orders", label: "Orders" },
  { id: "history", label: "History" },
  { id: "exited", label: "Exited" },
];

export const assetConfig = {
  maxTradesDisplay: 100,
  chartHeight: 350,
  updateIntervals: {
    price: 3000,
    trades: 2000,
    holders: 10000,
  },
};
