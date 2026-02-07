export interface Holder {
  id: string;
  address: string;
  balance: number;
  percentage: number;
  valueUsd: number;
}

export interface HoldersStoreState {
  holders: Holder[];
  loading: boolean;
  setHolders: (holders: Holder[]) => void;
  updateHolder: (address: string, partial: Partial<Holder>) => void;
  setLoading: (loading: boolean) => void;
}
