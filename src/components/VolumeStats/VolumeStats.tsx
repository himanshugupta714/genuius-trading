import useAssetStore from "@/store/assetStore";
import { formatUsd, formatNumber, formatPercent } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

const VolumeStats = () => {
  const asset = useAssetStore((state) => state.asset);
  const loading = useAssetStore((state) => state.loading);

  if (loading || !asset) {
    return (
      <div className="flex gap-4 rounded-lg bg-panel border border-divider px-3 sm:px-4 py-3 mx-2 sm:mx-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={`vol-skeleton-${index}`} className="flex flex-col gap-1">
            <Skeleton width="4.375rem" height="0.625rem" />
            <Skeleton width="5.625rem" height="0.875rem" />
          </div>
        ))}
      </div>
    );
  }

  const isVolumePositive = asset.volumeChange24h >= 0;

  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 sm:gap-x-8 gap-y-3 sm:gap-y-2 rounded-lg bg-panel border border-divider/50 px-3 sm:px-4 py-3 mx-2 sm:mx-4 hover:border-divider transition-colors">
      <div className="flex flex-col gap-0.5 group cursor-default">
        <span className="text-[0.625rem] text-muted uppercase tracking-wider group-hover:text-bright transition-colors">
          24H Volume
        </span>
        <AnimatedNumber
          value={formatUsd(asset.volume24h)}
          className="text-sm font-semibold text-bright group-hover:text-white transition-colors"
        />
      </div>
      <div className="flex flex-col gap-0.5 group cursor-default">
        <span className="text-[0.625rem] text-muted uppercase tracking-wider group-hover:text-gain transition-colors">
          Buys
        </span>
        <span className="text-sm font-medium text-gain group-hover:text-[var(--color-gain-hover)] transition-colors">
          <AnimatedNumber
            value={`${formatNumber(asset.buys24h)} / ${formatUsd(asset.buyVolume24h)}`}
          />
        </span>
      </div>
      <div className="flex flex-col gap-0.5 group cursor-default">
        <span className="text-[0.625rem] text-muted uppercase tracking-wider group-hover:text-loss transition-colors">
          Sells
        </span>
        <span className="text-sm font-medium text-loss group-hover:text-[var(--color-loss-hover)] transition-colors">
          <AnimatedNumber
            value={`${formatNumber(asset.sells24h)} / ${formatUsd(asset.sellVolume24h)}`}
          />
        </span>
      </div>
      <div className="flex flex-col gap-0.5 group cursor-default">
        <span className="text-[0.625rem] text-muted uppercase tracking-wider group-hover:text-bright transition-colors">
          Vol. Change
        </span>
        <AnimatedNumber
          value={formatPercent(asset.volumeChange24h)}
          className={`text-sm font-medium transition-colors ${
            isVolumePositive
              ? "text-gain group-hover:text-[var(--color-gain-hover)]"
              : "text-loss group-hover:text-[var(--color-loss-hover)]"
          }`}
        />
      </div>
    </div>
  );
};

export default VolumeStats;
