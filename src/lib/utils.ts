import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export const formatUsd = (value: number): string => {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}K`;
  if (value >= 1) return `$${value.toFixed(2)}`;
  return `$${value.toFixed(6)}`;
};

export const formatNumber = (value: number): string => {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(2)}K`;
  return value.toLocaleString();
};

export const formatPercent = (value: number): string => {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
};

export const formatPrice = (value: number): string => {
  if (value >= 1) return `$${value.toFixed(2)}`;
  if (value >= 0.01) return `$${value.toFixed(4)}`;
  return `$${value.toFixed(6)}`;
};

export const shortenAddress = (address: string, chars = 4): string =>
  `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;

export const timeAgo = (timestamp: number): string => {
  const now = dayjs();
  const time = dayjs(timestamp);
  const diffInSeconds = now.diff(time, "second");

  if (diffInSeconds < 60) return `${diffInSeconds}s`;

  const diffInMinutes = now.diff(time, "minute");
  if (diffInMinutes < 60) return `${diffInMinutes}m`;

  const diffInHours = now.diff(time, "hour");
  if (diffInHours < 24) return `${diffInHours}h`;

  const diffInDays = now.diff(time, "day");
  return `${diffInDays}d`;
};

export const classNames = (...classes: Array<string | boolean | undefined | null>): string =>
  classes.filter(Boolean).join(" ");

export const generateId = (): string => crypto.randomUUID();
