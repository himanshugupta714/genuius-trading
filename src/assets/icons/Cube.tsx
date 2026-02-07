import type { SVGProps } from "react";

const Cube = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" fill="none" {...props}>
    <path
      d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
      stroke="currentColor"
      strokeWidth={1.5}
      fill="currentColor"
      fillOpacity={0.05}
    />
    <path d="M32 4L56 18L32 32L8 18L32 4Z" fill="currentColor" fillOpacity={0.1} />
    <path d="M32 32V60" stroke="currentColor" strokeWidth={1.5} strokeDasharray="2 2" />
  </svg>
);

export default Cube;
