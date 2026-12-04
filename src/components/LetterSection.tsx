  import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSectionScrollMotion } from "./motionHooks";
import { TypewriterText } from "./TypewriterText";

const LETTER_PARAGRAPHS = [
  "My Dearest,",
  "I am writing this because words sometimes catch in my throat when I look at you, overwhelmed by how much you mean to me. Please keep this little note as a token of my heart—a small reminder of a love that belongs entirely to you, even when we are apart.",
  "You have my whole heart, today and for all the days to come.",
  "Forever and always yours,",
  "With all my love",
];

const LETTER_TEXT = LETTER_PARAGRAPHS.join("\n\n");
const LETTER_MS_PER_CHAR = 16;
const SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Space",
  "End",
  "Home",
]);

export function LetterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { opacity, scale } = useSectionScrollMotion(sectionRef, {
    fadeOutOnExit: false,
  });

  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const lockedRef = useRef(false);

  const preventDefault = useCallback((e: Event) => {
    e.preventDefault();
  }, []);

  const preventScrollKeys = useCallback((e: KeyboardEvent) => {
    if (SCROLL_KEYS.has(e.code)) {
      e.preventDefault();
    }
  }, []);

  const lockScrollAndStart = useCallback(
    (el: HTMLElement) => {
      lockedRef.current = true;
      window.scrollTo({ top: el.offsetTop, behavior: "auto" });
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      window.addEventListener("wheel", preventDefault, { passive: false });
      window.addEventListener("touchmove", preventDefault, { passive: false });
      window.addEventListener("keydown", preventScrollKeys);
      setStarted(true);
    },
    [preventDefault, preventScrollKeys]
  );

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.removeEventListener("wheel", preventDefault);
    window.removeEventListener("touchmove", preventDefault);
    window.removeEventListener("keydown", preventScrollKeys);
  }, [preventDefault, preventScrollKeys]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (lockedRef.current || completed) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 0 && rect.bottom > window.innerHeight * 0.5) {
        lockScrollAndStart(el);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lockScrollAndStart, completed]);

  useEffect(() => unlockScroll, [unlockScroll]);

  const handleComplete = useCallback(() => {
    setCompleted(true);
    unlockScroll();
  }, [unlockScroll]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24"
      style={{ backgroundColor: "#550000" }}
      aria-label="A letter for you"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(122,13,13,0.55) 0%, rgba(61,0,0,0.85) 70%)",
        }}
      />

      <motion.div
        className="relative z-10 w-full max-w-3xl"
        style={{ opacity, scale }}
      >
        <div className="mx-auto rounded-[28px] border border-white/10 bg-black/10 px-6 py-10 shadow-2xl backdrop-blur-sm sm:px-12 sm:py-14">
          <p
            className="whitespace-pre-line text-center font-handwritten text-2xl leading-relaxed text-[#fdf1e3] sm:text-3xl sm:leading-relaxed md:text-4xl md:leading-relaxed"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,0.45)" }}
          >
            <TypewriterText
              text={LETTER_TEXT}
              start={started}
              msPerChar={LETTER_MS_PER_CHAR}
              onComplete={handleComplete}
            />
          </p>
        </div>

        {completed && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-8 text-center font-sans text-xs uppercase tracking-[0.3em] text-white/60"
          >
            Keep scrolling
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
