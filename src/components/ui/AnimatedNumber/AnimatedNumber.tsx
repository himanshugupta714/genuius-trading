import { useRef, useEffect } from "react";

interface AnimatedNumberProps {
  value: string;
  className?: string;
  flashOnChange?: boolean;
}

const AnimatedNumber = ({ value, className, flashOnChange = true }: AnimatedNumberProps) => {
  const prevRef = useRef(value);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!flashOnChange || prevRef.current === value || !spanRef.current) return;

    const prev = parseFloat(prevRef.current.replace(/[^0-9.-]/g, "")) || 0;
    const curr = parseFloat(value.replace(/[^0-9.-]/g, "")) || 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (curr > prev) {
      spanRef.current.classList.add("animate-flash-up");
      timerId = setTimeout(() => spanRef.current?.classList.remove("animate-flash-up"), 600);
    } else if (curr < prev) {
      spanRef.current.classList.add("animate-flash-down");
      timerId = setTimeout(() => spanRef.current?.classList.remove("animate-flash-down"), 600);
    }

    prevRef.current = value;

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [value, flashOnChange]);

  return (
    <span ref={spanRef} className={`${className} transition-all duration-300 inline-block`}>
      {value}
    </span>
  );
};

export default AnimatedNumber;
