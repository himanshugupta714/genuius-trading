import type { SVGProps } from "react";
import { icons } from "@/assets/icons";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string;
}

const Icon = ({ name, ...props }: IconProps) => {
  const SvgComponent = icons[name];
  if (!SvgComponent) return null;
  return <SvgComponent {...props} />;
};

export default Icon;
