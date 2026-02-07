import Image from "next/image";
import type { TrendingToken as TrendingTokenType } from "@/types/trending";
import { formatUsd, formatPercent } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

interface TrendingTokenProps {
  token: TrendingTokenType;
  onClick?: () => void;
}

const TrendingToken = ({ token, onClick }: TrendingTokenProps) => {
  const isPositive = token.priceChange24h >= 0;

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded px-2.5 py-1 shrink-0 cursor-pointer hover:bg-panel-light/60 active:bg-panel-light transition-all group border border-transparent hover:border-divider"
    >
      {token.imageUrl ? (
        <Image
          src={token.imageUrl}
          alt={token.symbol}
          width={20}
          height={20}
          className="h-5 w-5 rounded-full object-cover shrink-0"
          unoptimized
        />
      ) : (
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/20 text-[0.625rem] font-bold text-accent group-hover:bg-accent/40 group-active:bg-accent/50 transition-all shrink-0">
          {token.symbol.charAt(0)}
        </div>
      )}
      <span className="text-xs font-medium text-bright whitespace-nowrap group-hover:text-white transition-colors">
        {token.name}
      </span>
      <AnimatedNumber
        value={formatUsd(token.price)}
        className="text-xs text-muted group-hover:text-bright transition-colors"
      />
      <Badge
        variant={isPositive ? "positive" : "negative"}
        className="text-[0.625rem] px-1.5 py-0 group-hover:scale-105 transition-transform"
      >
        {isPositive ? "\u25B2" : "\u25BC"}{" "}
        {formatPercent(token.priceChange24h).replace(/^[+-]/, "")}
      </Badge>
    </button>
  );
};

export default TrendingToken;
