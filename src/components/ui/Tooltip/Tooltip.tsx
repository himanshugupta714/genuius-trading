import { useState, useRef, useCallback, useEffect } from "react";
import { classNames } from "@/lib/utils";

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: "top" | "bottom";
  className?: string;
}

const Tooltip = ({ content, children, position = "top", className }: TooltipProps) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const show = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setVisible(true);
  }, []);

  const hide = useCallback(() => {
    timeoutRef.current = setTimeout(() => setVisible(false), 100);
  }, []);

  return (
    <div className="relative inline-flex" onMouseEnter={show} onMouseLeave={hide}>
      {children}
      {visible && (
        <div
          className={classNames(
            "absolute left-1/2 -translate-x-1/2 z-50 px-2.5 py-1.5 text-xs rounded-md bg-panel-light border border-divider text-bright shadow-lg whitespace-nowrap animate-fade-in pointer-events-none",
            position === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5",
            className
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
