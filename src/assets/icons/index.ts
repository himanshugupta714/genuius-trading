import type { ComponentType, SVGProps } from "react";
import ArrowUp from "./ArrowUp";
import ArrowDown from "./ArrowDown";
import ChevronLeft from "./ChevronLeft";
import ChevronRight from "./ChevronRight";
import ChevronUp from "./ChevronUp";
import Copy from "./Copy";
import ExternalLink from "./ExternalLink";
import Filter from "./Filter";
import SortArrows from "./SortArrows";
import Globe from "./Globe";
import Twitter from "./Twitter";
import Telegram from "./Telegram";
import Cube from "./Cube";
import XCircle from "./XCircle";
import ChartLine from "./ChartLine";

export const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  ExternalLink,
  Filter,
  SortArrows,
  Globe,
  Twitter,
  Telegram,
  Cube,
  XCircle,
  ChartLine,
};
