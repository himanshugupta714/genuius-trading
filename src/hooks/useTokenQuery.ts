import { useQuery } from "@tanstack/react-query";
import { fetchTokenData, transformToAssetMetadata } from "@/lib/api/codexApi";
import type { AssetMetadata } from "@/types/asset";

interface UseTokenQueryOptions {
  tokenAddress: string;
  networkId: number;
  refetchInterval?: number;
}

/**
 * Hook to fetch token data with automatic polling
 */
export function useTokenQuery({
  tokenAddress,
  networkId,
  refetchInterval = 30000,
}: UseTokenQueryOptions) {
  return useQuery({
    queryKey: ["token", tokenAddress, networkId],
    queryFn: async (): Promise<AssetMetadata | null> => {
      const data = await fetchTokenData(tokenAddress, networkId);
      return transformToAssetMetadata(data, tokenAddress, networkId);
    },
    refetchInterval,
    refetchIntervalInBackground: true,
    staleTime: 15000,
  });
}
