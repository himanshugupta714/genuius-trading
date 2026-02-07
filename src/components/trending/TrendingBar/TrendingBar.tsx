import { useRef, useState, useCallback } from "react";
import _ from "lodash";
import useTrendingStore from "@/store/trendingStore";
import TrendingToken from "../TrendingToken";
import Icon from "@/components/Icon";
import { Skeleton } from "@/components/ui/Skeleton";

interface TrendingBarProps {
  onTokenSelect?: (tokenAddress: string, networkId: number) => void;
}

const TrendingBar = ({ onTokenSelect }: TrendingBarProps) => {
  const tokens = useTrendingStore((state) => state.tokens);
  const loading = useTrendingStore((state) => state.loading);
  const [collapsed, setCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  }, []);

  const toggleCollapse = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, []);

  if (collapsed) {
    return (
      <div className="sticky top-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-divider flex items-center justify-between px-4 py-1">
        <span className="text-xs text-muted">Trending Tokens</span>
        <button
          onClick={toggleCollapse}
          className="text-muted hover:text-bright transition-colors p-1 rounded hover:bg-panel-light"
        >
          <Icon name="ChevronRight" width={14} height={14} className="rotate-90" />
        </button>
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-divider">
      <div className="flex items-center gap-1 px-2 py-1.5">
        <button
          onClick={() => scroll("left")}
          className="shrink-0 text-muted hover:text-bright transition-colors p-1 rounded hover:bg-panel-light"
        >
          <Icon name="ChevronLeft" width={14} height={14} />
        </button>

        <div
          ref={scrollRef}
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1"
        >
          {loading &&
            _.times(8, (index) => (
              <Skeleton
                key={`trending-skeleton-${index}`}
                width="10rem"
                height="1.75rem"
                className="shrink-0 rounded"
              />
            ))}
          {!loading &&
            _.map(tokens, (token) => (
              <TrendingToken
                key={token.id}
                token={token}
                onClick={() => onTokenSelect?.(token.id, token.networkId)}
              />
            ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="shrink-0 text-muted hover:text-bright transition-colors p-1 rounded hover:bg-panel-light"
        >
          <Icon name="ChevronRight" width={14} height={14} />
        </button>

        <button
          onClick={toggleCollapse}
          className="shrink-0 text-muted hover:text-bright transition-colors p-1 rounded hover:bg-panel-light"
        >
          <Icon name="ChevronUp" width={14} height={14} />
        </button>
      </div>
    </div>
  );
};

export default TrendingBar;
