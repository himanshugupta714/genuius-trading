import { classNames } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
}

interface TabGroupProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

const TabGroup = ({ tabs, activeTab, onTabChange, className }: TabGroupProps) => (
  <div className={classNames("flex gap-0 border-b border-divider/50 overflow-x-auto scrollbar-none", className)}>
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onTabChange(tab.id)}
        className={classNames(
          "relative px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all rounded-t-md whitespace-nowrap shrink-0",
          activeTab === tab.id
            ? "text-white bg-panel-light/70 shadow-[0_-2px_8px_rgba(139,92,246,0.15)]"
            : "text-muted hover:text-bright hover:bg-panel-light/40 active:bg-panel-light/60 hover:scale-[1.02] active:scale-100"
        )}
      >
        <span className={classNames("transition-colors", activeTab === tab.id && "animate-color-shift")}>
          {tab.label}
        </span>
        {activeTab === tab.id && (
          <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-gradient-to-r from-accent/50 via-accent to-accent/50 rounded-full shadow-[0_0_0.5rem_rgba(139,92,246,0.6)]" />
        )}
      </button>
    ))}
  </div>
);

export default TabGroup;
