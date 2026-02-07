import { useState, useCallback } from "react";
import { classNames } from "@/lib/utils";
import Icon from "@/components/Icon";

interface CopyTextProps {
  text: string;
  displayText?: string;
  className?: string;
}

const CopyText = ({ text, displayText, className }: CopyTextProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className={classNames(
        "inline-flex items-center gap-1 group cursor-pointer hover:scale-105 active:scale-95 transition-transform relative",
        className
      )}
    >
      <span
        className={classNames(
          "transition-colors",
          copied
            ? "text-gain"
            : "group-hover:text-accent group-active:text-[var(--color-accent-hover)]"
        )}
      >
        {displayText ?? text}
      </span>
      <Icon
        name="Copy"
        width={12}
        height={12}
        className={classNames(
          "shrink-0 transition-all",
          copied
            ? "text-gain"
            : "text-muted/0 group-hover:text-accent group-active:text-[var(--color-accent-hover)]"
        )}
      />
      {copied && (
        <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 text-gain text-[0.625rem] animate-fade-in font-semibold bg-panel px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
          Copied!
        </span>
      )}
    </button>
  );
};

export default CopyText;
