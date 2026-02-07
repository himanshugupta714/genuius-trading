import type { Trade } from "@/types/trade";

export type SortField = "age" | "price" | "totalUsd";
export type SortDirection = "asc" | "desc";

export interface TableColumn {
  id: string;
  label: string;
  sortable: boolean;
  width: string;
}

export const tableColumns: TableColumn[] = [
  { id: "age", label: "Age", sortable: true, width: "min-w-[3.75rem] w-[10%]" },
  { id: "type", label: "Type", sortable: false, width: "min-w-[3.125rem] w-[8%]" },
  { id: "price", label: "Price", sortable: true, width: "min-w-[5.625rem] w-[14%]" },
  { id: "amount", label: "Amount", sortable: false, width: "min-w-[5rem] w-[16%]" },
  { id: "totalUsd", label: "Total USD", sortable: true, width: "min-w-[7.5rem] w-[26%]" },
  { id: "trader", label: "Trader", sortable: false, width: "min-w-[6.875rem] w-[26%]" },
];

export const sortKeyMap: Record<SortField, (trade: Trade) => number> = {
  age: (trade) => trade.timestamp,
  price: (trade) => trade.price,
  totalUsd: (trade) => trade.totalUsd,
};
