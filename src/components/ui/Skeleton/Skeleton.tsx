import { classNames } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
}

const Skeleton = ({ className, width, height }: SkeletonProps) => (
  <div
    className={classNames("animate-pulse rounded bg-panel-light", className)}
    style={{ width, height }}
  />
);

interface SkeletonRowProps {
  columns: number;
  rows?: number;
}

const SkeletonRow = ({ columns, rows = 5 }: SkeletonRowProps) => (
  <>
    {Array.from({ length: rows }).map((_, rowIndex) => (
      <tr key={`skeleton-row-${rowIndex}`}>
        {Array.from({ length: columns }).map((_, colIndex) => (
          <td key={`skeleton-col-${colIndex}`} className="px-4 py-3">
            <Skeleton height="1rem" width={colIndex === 0 ? "2.5rem" : "5rem"} />
          </td>
        ))}
      </tr>
    ))}
  </>
);

export { Skeleton, SkeletonRow };
