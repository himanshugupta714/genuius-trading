import Image from "next/image";
import useAssetStore from "@/store/assetStore";
import { formatPrice, formatPercent } from "@/lib/utils";
import Icon from "@/components/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

const AssetHeader = () => {
  const asset = useAssetStore((state) => state.asset);
  const loading = useAssetStore((state) => state.loading);

  if (loading || !asset) {
    return (
      <div className="flex items-center gap-4 px-4 py-3">
        <Skeleton width="2.5rem" height="2.5rem" className="rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton width="7.5rem" height="1.25rem" />
          <Skeleton width="12.5rem" height="1.75rem" />
        </div>
      </div>
    );
  }

  const isPricePositive = asset.priceChange24h >= 0;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-3 sm:px-4 py-3 border-b border-divider/50 w-full">
      <div className="flex items-center gap-3 min-w-0">
        {asset.imageUrl ? (
          <Image
            src={asset.imageUrl}
            alt={asset.tokenSymbol}
            width={40}
            height={40}
            className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover hover:scale-110 transition-transform"
            unoptimized
          />
        ) : (
          <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 text-bright text-xs sm:text-sm font-bold hover:bg-accent/30 transition-all cursor-pointer">
            {asset.tokenSymbol.charAt(0)}
          </div>
        )}

        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-wrap">
          <h1 className="text-base sm:text-lg font-bold text-bright hover:text-white transition-colors truncate">
            {asset.tokenName}
          </h1>
          <span className="text-xs sm:text-sm text-muted hover:text-bright transition-colors cursor-default">
            {asset.tokenSymbol}
          </span>
          <div className="flex items-center gap-1.5 text-muted">
            <a
              href="#"
              className="hover:text-accent transition-all p-0.5 rounded hover:bg-panel-light hover:scale-110 active:scale-95"
            >
              <Icon name="Twitter" width={14} height={14} />
            </a>
            <a
              href="#"
              className="hover:text-accent transition-all p-0.5 rounded hover:bg-panel-light hover:scale-110 active:scale-95"
            >
              <Icon name="Globe" width={14} height={14} />
            </a>
            <a
              href="#"
              className="hover:text-accent transition-all p-0.5 rounded hover:bg-panel-light hover:scale-110 active:scale-95"
            >
              <Icon name="Telegram" width={14} height={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 sm:ml-auto pl-11 sm:pl-0">
        <AnimatedNumber
          value={formatPrice(asset.price)}
          className="text-xl sm:text-2xl font-bold text-bright hover:text-white transition-colors"
        />
        <span
          className={`flex items-center gap-1 text-xs sm:text-sm font-medium transition-all ${
            isPricePositive
              ? "text-gain hover:text-[var(--color-gain-hover)]"
              : "text-loss hover:text-[var(--color-loss-hover)]"
          }`}
        >
          <Icon name={isPricePositive ? "ArrowUp" : "ArrowDown"} width={14} height={14} />
          <AnimatedNumber value={formatPercent(asset.priceChange24h)} />
        </span>
      </div>
    </div>
  );
};

export default AssetHeader;
