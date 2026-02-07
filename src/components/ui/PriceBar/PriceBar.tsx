import { classNames } from "@/lib/utils";

interface PriceBarProps {
  value: number;
  maxValue: number;
  type: "buy" | "sell";
  children: React.ReactNode;
  isNew?: boolean;
  className?: string;
}

const PriceBar = ({ value, maxValue, type, children, isNew = false, className }: PriceBarProps) => {
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div
      className={classNames(
        "relative flex items-center h-6 rounded overflow-hidden",
        className
      )}
    >
      <div
        className={classNames(
          "absolute inset-y-0 left-0 rounded",
          isNew && "animate-bar-slide",
          type === "buy"
            ? "bg-gradient-to-r from-gain/30 via-gain/15 to-transparent"
            : "bg-gradient-to-r from-loss/30 via-loss/15 to-transparent"
        )}
        style={{ width: `${percentage}%` }}
      />
      <span className="relative z-10 px-2 whitespace-nowrap">
        {children}
      </span>
    </div>
  );
};

export default PriceBar;
