import { useMemo, useState, useCallback } from "react";
import { TableVirtuoso } from "react-virtuoso";
import _ from "lodash";
import useTradesStore from "@/store/tradesStore";
import {
  formatPrice,
  formatNumber,
  formatUsd,
  shortenAddress,
  timeAgo,
  classNames,
} from "@/lib/utils";
import { SkeletonRow } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import CopyText from "@/components/ui/CopyText";
import PriceBar from "@/components/ui/PriceBar";
import {
  tableColumns,
  sortKeyMap,
  type SortField,
  type SortDirection,
} from "./config";

const headerCellClass =
  "px-4 py-3 text-left text-xs font-medium text-muted whitespace-nowrap bg-dark";

const TradesTable = () => {
  const trades = useTradesStore((state) => state.trades);
  const loading = useTradesStore((state) => state.loading);
  const isNewTrade = useTradesStore((state) => state.isNewTrade);
  const [sortField, setSortField] = useState<SortField>("age");
  const [sortDir, setSortDir] = useState<SortDirection>("desc");

  const handleSort = useCallback(
    (field: string) => {
      const sortFieldKey = field as SortField;
      if (!(sortFieldKey in sortKeyMap)) return;
      if (sortField === sortFieldKey) {
        setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortField(sortFieldKey);
        setSortDir("desc");
      }
    },
    [sortField],
  );

  const sortedTrades = useMemo(() => {
    const getter = sortKeyMap[sortField];
    const sorted = _.orderBy(trades, [getter], [sortDir]);
    return sorted;
  }, [trades, sortField, sortDir]);

  const maxTotalUsd = useMemo(
    () => Math.max(...trades.map((trade) => trade.totalUsd), 1),
    [trades],
  );

  if (loading) {
    return (
      <div className="overflow-x-auto w-full scrollbar-none">
        <table className="w-full text-sm min-w-[37.5rem]">
          <thead>
            <tr>
              {tableColumns.map((col) => (
                <th
                  key={col.id}
                  className={classNames(headerCellClass, col.width)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <SkeletonRow columns={6} rows={10} />
          </tbody>
        </table>
      </div>
    );
  }

  if (trades.length === 0) {
    return <EmptyState message="No trades yet" icon="cube" />;
  }

  return (
    <div className="overflow-x-auto w-full scrollbar-none">
      <div className="min-w-[37.5rem]">
        <TableVirtuoso
          style={{ height: "31.25rem" }}
          data={sortedTrades}
          overscan={20}
          increaseViewportBy={{ top: 50, bottom: 0 }}
          fixedHeaderContent={() => (
            <tr className="border-b-2 border-divider">
              {tableColumns.map((col) => (
                <th
                  key={col.id}
                  className={classNames(headerCellClass, col.width)}
                  onClick={col.sortable ? () => handleSort(col.id) : undefined}
                >
                  <span
                    className={classNames(
                      "inline-flex items-center gap-1 select-none",
                      col.sortable &&
                        "cursor-pointer hover:text-bright transition-colors",
                    )}
                  >
                    {col.label}
                    {col.sortable && (
                      <span
                        className={classNames(
                          "inline-flex flex-col text-[0.5rem] leading-none",
                          sortField === col.id
                            ? "text-accent"
                            : "text-muted/40",
                        )}
                      >
                        <span
                          className={
                            sortField === col.id && sortDir === "asc"
                              ? "text-accent"
                              : "text-muted/30"
                          }
                        >
                          &#9650;
                        </span>
                        <span
                          className={
                            sortField === col.id && sortDir === "desc"
                              ? "text-accent"
                              : "text-muted/30"
                          }
                        >
                          &#9660;
                        </span>
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          )}
          itemContent={(_index, trade) => {
            const isNew = isNewTrade(trade.id);

            return (
              <>
                <td className="px-2 sm:px-4 py-2.5 text-muted text-xs min-w-[3.75rem] w-[10%]">
                  {timeAgo(trade.timestamp)}
                </td>
                <td className="px-2 sm:px-4 py-2.5 min-w-[3.125rem] w-[8%]">
                  <span
                    className={classNames(
                      "font-medium text-xs transition-colors",
                      trade.type === "buy"
                        ? "text-gain group-hover:text-[var(--color-gain-hover)]"
                        : "text-loss group-hover:text-[var(--color-loss-hover)]",
                    )}
                  >
                    {trade.type === "buy" ? "Buy" : "Sell"}
                  </span>
                </td>
                <td className="px-2 sm:px-4 py-2.5 text-bright text-xs font-mono min-w-[5.625rem] w-[14%] group-hover:text-white transition-colors">
                  {formatPrice(trade.price)}
                </td>
                <td className="px-2 sm:px-4 py-2.5 text-bright text-xs min-w-[5rem] w-[16%] group-hover:text-white transition-colors">
                  {formatNumber(trade.amount)}
                </td>
                <td className="px-2 sm:px-4 py-2.5 min-w-[7.5rem] w-[26%]">
                  <PriceBar
                    value={trade.totalUsd}
                    maxValue={maxTotalUsd}
                    type={trade.type}
                    isNew={isNew}
                  >
                    <span
                      className={classNames(
                        "font-medium text-xs",
                        trade.type === "buy" ? "text-gain" : "text-loss",
                      )}
                    >
                      {formatUsd(trade.totalUsd)}
                    </span>
                  </PriceBar>
                </td>
                <td className="px-2 sm:px-4 py-2.5 min-w-[6.875rem] w-[26%]">
                  <CopyText
                    text={trade.traderAddress}
                    displayText={shortenAddress(trade.traderAddress)}
                    className="font-mono text-xs text-muted"
                  />
                </td>
              </>
            );
          }}
          components={{
            Table: (props) => <table {...props} className="w-full text-sm" />,
            TableBody: (props) => <tbody {...props} />,
            TableHead: (props) => (
              <thead
                {...props}
                className="sticky top-0 z-50 bg-dark shadow-[0_4px_12px_rgba(9,0,25,0.9)]"
                style={{ isolation: "isolate" }}
              />
            ),
            TableRow: (props) => (
              <tr
                {...props}
                className="border-b border-divider/30 transition-all hover:bg-panel-light/50 hover:border-divider/60 group cursor-pointer active:bg-panel-light/70"
              />
            ),
          }}
        />
      </div>
    </div>
  );
};

export default TradesTable;
