import { useQuery } from "@tanstack/react-query";
import { fetchTrendingTokens } from "@/lib/api/codexApi";
import type { TrendingToken } from "@/types/trending";

interface UseTrendingQueryOptions {
  networkId: number;
  limit?: number;
  refetchInterval?: number;
}

/**
 * Hook to fetch trending tokens with automatic polling
 */
export function useTrendingQuery({
  networkId,
  limit = 10,
  refetchInterval = 60000,
}: UseTrendingQueryOptions) {
  return useQuery({
    queryKey: ["trending", networkId, limit],
    queryFn: (): Promise<TrendingToken[]> => fetchTrendingTokens(networkId, limit),
    refetchInterval,
    refetchIntervalInBackground: true,
    staleTime: 30000,
  });
}
