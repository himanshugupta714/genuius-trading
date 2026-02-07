import { useEffect, useRef } from "react";
import useAssetStore from "@/store/assetStore";
import useTrendingStore from "@/store/trendingStore";
import useTradesStore from "@/store/tradesStore";
import useHoldersStore from "@/store/holdersStore";
import { generateInitialTrades, generateNewTrade, mockHolders } from "@/lib/sockets/mockData";
import { PollingInterval } from "@/lib/constants";
import { useTokenQuery } from "./useTokenQuery";
import { useTrendingQuery } from "./useTrendingQuery";

interface UseTokenDataOptions {
  tokenAddress: string;
  networkId: number;
  refetchInterval?: number;
}

/**
 * Hook to fetch and manage token data from Codex API with automatic polling
 * Falls back to mock data for trades and holders (which require websocket subscriptions)
 */
export function useTokenData({
  tokenAddress,
  networkId,
  refetchInterval = PollingInterval.TOKEN_DATA,
}: UseTokenDataOptions) {
  const setAsset = useAssetStore((state) => state.setAsset);
  const setAssetLoading = useAssetStore((state) => state.setLoading);
  const setAssetError = useAssetStore((state) => state.setError);
  const setTrending = useTrendingStore((state) => state.setTokens);
  const setTrades = useTradesStore((state) => state.setTrades);
  const addTrade = useTradesStore((state) => state.addTrade);
  const setHolders = useHoldersStore((state) => state.setHolders);

  const tradeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    data: tokenData,
    error: tokenError,
    isLoading,
  } = useTokenQuery({
    tokenAddress,
    networkId,
    refetchInterval,
  });

  const { data: trendingData } = useTrendingQuery({
    networkId,
    refetchInterval: PollingInterval.TRENDING,
  });

  useEffect(() => {
    setAssetLoading(isLoading);

    if (tokenError) {
      setAssetError(
        tokenError instanceof Error ? tokenError.message : "Failed to fetch token data"
      );
    } else if (tokenData) {
      setAsset(tokenData);
      setAssetError(null);
    }

    if (trendingData) {
      setTrending(trendingData);
    }
    // Store setters are stable and don't need to be in deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, tokenError, tokenData, trendingData]);

  useEffect(() => {
    const initialTrades = generateInitialTrades(30);
    setTrades(initialTrades);

    setHolders(mockHolders);

    tradeIntervalRef.current = setInterval(() => {
      const trade = generateNewTrade();
      trade.totalUsd = trade.price * trade.amount;
      addTrade(trade);
    }, PollingInterval.MOCK_TRADES);

    return () => {
      if (tradeIntervalRef.current) {
        clearInterval(tradeIntervalRef.current);
      }
    };
    // Store setters are stable and don't need to be in deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { isLoading, error: tokenError };
}
