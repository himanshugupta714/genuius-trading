import type { SVGProps } from "react";

const SortArrows = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
  </svg>
);

export default SortArrows;
