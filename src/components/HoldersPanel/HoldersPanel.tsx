import useHoldersStore from "@/store/holdersStore";
import { formatNumber, formatUsd } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import { SkeletonRow } from "@/components/ui/Skeleton";
import CopyText from "@/components/ui/CopyText";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

const HoldersPanel = () => {
  const holders = useHoldersStore((state) => state.holders);
  const loading = useHoldersStore((state) => state.loading);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-divider">
            <th className="px-4 py-2.5 text-left text-xs font-medium text-muted">
              Rank
            </th>
            <th className="px-4 py-2.5 text-left text-xs font-medium text-muted">
              Address
            </th>
            <th className="px-4 py-2.5 text-right text-xs font-medium text-muted">
              Balance
            </th>
            <th className="px-4 py-2.5 text-right text-xs font-medium text-muted">
              %
            </th>
            <th className="px-4 py-2.5 text-right text-xs font-medium text-muted">
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {loading && <SkeletonRow columns={5} rows={8} />}
          {!loading && holders.length === 0 && (
            <tr>
              <td colSpan={5}>
                <EmptyState message="No holder data available" icon="cube" />
              </td>
            </tr>
          )}
          {!loading &&
            holders.map((holder, rank) => (
              <tr
                key={holder.id}
                className="border-b border-divider/30 transition-colors hover:bg-panel-light/50 group"
              >
                <td className="px-4 py-2.5 text-muted text-xs">{rank + 1}</td>
                <td className="px-4 py-2.5">
                  <CopyText
                    text={holder.address}
                    displayText={holder.address}
                    className="font-mono text-xs text-accent"
                  />
                </td>
                <td className="px-4 py-2.5 text-right text-bright text-xs">
                  <AnimatedNumber value={formatNumber(holder.balance)} />
                </td>
                <td className="px-4 py-2.5 text-right text-muted text-xs">
                  {holder.percentage.toFixed(2)}
                </td>
                <td className="px-4 py-2.5 text-right text-bright text-xs">
                  <AnimatedNumber value={formatUsd(holder.valueUsd)} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default HoldersPanel;
