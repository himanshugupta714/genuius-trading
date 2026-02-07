import { useState, useCallback } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useTokenData } from "@/hooks/useTokenData";
import useAssetStore from "@/store/assetStore";

import { panelTabs } from "@/config";
import TrendingBar from "@/components/trending/TrendingBar";
import ErrorState from "@/components/ui/ErrorState";
import TabGroup from "@/components/ui/TabGroup";
import EmptyState from "@/components/ui/EmptyState";
import { DEFAULT_TOKEN, PollingInterval, TabName } from "@/lib/constants";
import TradesTable from "@/components/TradesTable";
import HoldersPanel from "@/components/HoldersPanel";
import AssetHeader from "@/components/AssetHeader";
import StatsRow from "@/components/StatsRow";
import ChartPlaceholder from "@/components/ChartPlaceholder";
import VolumeStats from "@/components/VolumeStats";

const TabContent = ({ activeTab }: { activeTab: string }) => {
  if (activeTab === TabName.TRADES) return <TradesTable />;
  if (activeTab === TabName.HOLDERS) return <HoldersPanel />;
  return (
    <EmptyState
      message={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} nothing here yet`}
      icon="cube"
    />
  );
};

const AssetPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(TabName.TRADES);
  const error = useAssetStore((state) => state.error);
  const asset = useAssetStore((state) => state.asset);

  const tokenAddress = (router.query.symbol as string) || DEFAULT_TOKEN.ADDRESS;
  const networkId = router.query.networkId
    ? parseInt(router.query.networkId as string, 10)
    : DEFAULT_TOKEN.NETWORK_ID;

  const { isLoading } = useTokenData({
    tokenAddress,
    networkId,
    refetchInterval: PollingInterval.TOKEN_DATA,
  });

  const handleTokenSelect = useCallback(
    (tokenAddress: string, networkId: number) => {
      router.push(`/token/${tokenAddress}?networkId=${networkId}`, undefined, {
        shallow: true,
      });
      setActiveTab(TabName.TRADES);
    },
    [router],
  );

  if (error) {
    return (
      <div className="min-h-screen bg-dark">
        <ErrorState message={error} />
      </div>
    );
  }

  if (isLoading && !asset) {
    return (
      <>
        <Head>
          <title>Loading... | Asset Tracker</title>
        </Head>
        <div className="min-h-screen bg-dark text-bright w-full">
          <TrendingBar />
          <main className="w-full">
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="inline-block w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-muted">Loading token data...</p>
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }

  const pageTitle = asset
    ? `${asset.tokenSymbol} | Asset Tracker`
    : "Loading... | Asset Tracker";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <div className="min-h-screen bg-dark text-bright w-full">
        <TrendingBar onTokenSelect={handleTokenSelect} />

        <main className="w-full">
          <AssetHeader />
          <StatsRow />
          <ChartPlaceholder />
          <VolumeStats />

          <div className="mt-3">
            <TabGroup
              tabs={panelTabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              className="px-2 sm:px-4"
            />
            <TabContent activeTab={activeTab} />
          </div>
        </main>
      </div>
    </>
  );
};

export default AssetPage;
