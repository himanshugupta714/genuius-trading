import { classNames } from "@/lib/utils";

interface BadgeProps {
  variant: "positive" | "negative" | "neutral";
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeProps["variant"], string> = {
  positive: "bg-gain/15 text-gain hover:bg-gain/25 hover:text-[var(--color-gain-hover)]",
  negative: "bg-loss/15 text-loss hover:bg-loss/25 hover:text-[var(--color-loss-hover)]",
  neutral: "bg-muted/15 text-muted hover:bg-muted/25 hover:text-bright",
};

const Badge = ({ variant, children, className }: BadgeProps) => (
  <span
    className={classNames(
      "inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium transition-all",
      variantStyles[variant],
      className
    )}
  >
    {children}
  </span>
);

export default Badge;
