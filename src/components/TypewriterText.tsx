import { useEffect, useRef, useState } from "react";

interface TypewriterTextProps {
  text: string;
  msPerChar?: number;
  start: boolean;
  onComplete?: () => void;
  className?: string;
  showCaret?: boolean;
}

export function TypewriterText({
  text,
  msPerChar = 55,
  start,
  onComplete,
  className = "",
  showCaret = true,
}: TypewriterTextProps) {
  const [charCount, setCharCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!start || completedRef.current) return;

    const tick = (now: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = now;
      }
      const elapsed = now - startTimeRef.current;
      const nextCount = Math.min(text.length, Math.floor(elapsed / msPerChar));
      setCharCount(nextCount);

      if (nextCount >= text.length) {
        completedRef.current = true;
        onCompleteRef.current?.();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [start, text, msPerChar]);

  const finished = charCount >= text.length;

  return (
    <span className={className}>
      {text.slice(0, charCount)}
      {showCaret && !finished && start && (
        <span className="typewriter-caret" aria-hidden="true">
          |
        </span>
      )}
    </span>
  );
}
