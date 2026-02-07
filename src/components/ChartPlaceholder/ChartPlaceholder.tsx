import Icon from "@/components/Icon";

const ChartPlaceholder = () => (
  <div className="relative flex items-center justify-center bg-panel border border-divider rounded-lg mx-2 sm:mx-4 my-2 h-[12.5rem] sm:h-[21.875rem] overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
    <div className="z-10 flex flex-col items-center gap-2 text-muted">
      <Icon name="ChartLine" width={48} height={48} />
      <span className="text-sm">Chart Placeholder</span>
      <span className="text-xs text-muted/60">
        TradingView integration area
      </span>
    </div>
  </div>
);

export default ChartPlaceholder;
