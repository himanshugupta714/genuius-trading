import useAssetStore from "@/store/assetStore";
import { formatUsd, formatNumber, formatPercent } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import Tooltip from "@/components/ui/Tooltip";

interface StatItemProps {
  label: string;
  value: string;
  tooltip?: string;
  valueClassName?: string;
}

const StatItem = ({ label, value, tooltip, valueClassName }: StatItemProps) => {
  const content = (
    <div className="flex flex-col gap-0.5 group cursor-default shrink-0">
      <span className="text-[0.625rem] text-muted whitespace-nowrap uppercase tracking-wide group-hover:text-bright transition-colors">
        {label}
      </span>
      <AnimatedNumber
        value={value}
        className={`text-xs font-semibold text-bright whitespace-nowrap group-hover:text-white transition-colors ${valueClassName ?? ""}`}
      />
    </div>
  );

  if (tooltip) {
    return <Tooltip content={tooltip}>{content}</Tooltip>;
  }

  return content;
};

const StatsRow = () => {
  const asset = useAssetStore((state) => state.asset);
  const loading = useAssetStore((state) => state.loading);

  if (loading || !asset) {
    return (
      <div className="flex gap-4 sm:gap-6 overflow-x-auto px-3 sm:px-4 py-2 border-y border-divider scrollbar-none">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={`stat-skeleton-${index}`}
            className="flex flex-col gap-1 shrink-0"
          >
            <Skeleton width="3rem" height="0.625rem" />
            <Skeleton width="4rem" height="0.875rem" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto px-3 sm:px-4 py-2 border-y border-divider/50 scrollbar-none bg-gradient-to-r from-transparent via-panel/20 to-transparent">
      <StatItem
        label="Volume"
        value={formatUsd(asset.volume24h)}
        tooltip="24h trading volume"
      />
      <StatItem
        label="M.Cap"
        value={formatUsd(asset.marketCap)}
        tooltip="Market capitalization"
      />
      <StatItem
        label="Liquidity"
        value={formatUsd(asset.liquidity)}
        tooltip="Available liquidity"
      />
      <StatItem
        label="Holders"
        value={formatNumber(asset.holdersCount)}
        tooltip="Total token holders"
      />
      <StatItem label="Age" value={asset.age} />
      <StatItem
        label="Supply"
        value={formatNumber(asset.supply)}
        tooltip="Total token supply"
      />
      <StatItem
        label="Buy Pressure"
        value={formatPercent(asset.buyPressure)}
        tooltip="Buy vs sell ratio"
        valueClassName={
          asset.buyPressure >= 0
            ? "text-gain hover:text-[var(--color-gain-hover)]"
            : "text-loss hover:text-[var(--color-loss-hover)]"
        }
      />
    </div>
  );
};

export default StatsRow;
