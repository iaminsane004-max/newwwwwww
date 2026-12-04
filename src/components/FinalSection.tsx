import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSectionScrollMotion } from "./motionHooks";
import { TypewriterText } from "./TypewriterText";

const HEART_TILE_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
    <defs>
      <path id='h' d='M20 8 C16 -1 3 -1 1 9 C-1 18 6 25 20 38 C34 25 41 18 39 9 C37 -1 24 -1 20 8 Z' fill='#ff5a5a'/>
    </defs>
    <use href='#h' x='6' y='4' transform='rotate(-10 26 22)'/>
    <use href='#h' x='94' y='18' transform='rotate(12 114 36) scale(0.8)'/>
    <use href='#h' x='40' y='90' transform='rotate(6 60 108) scale(1.15)'/>
    <use href='#h' x='118' y='104' transform='rotate(-14 138 122) scale(0.7)'/>
  </svg>`)}")`;

export function FinalSection({
  onReturnToStart,
}: {
  onReturnToStart: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { opacity, scale } = useSectionScrollMotion(sectionRef, {
    fadeOutOnExit: false,
  });
  const [started, setStarted] = useState(false);

  const handleReturn = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    onReturnToStart();
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6"
      style={{ backgroundColor: "#550000" }}
      aria-label="I love you to the moon and back"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: HEART_TILE_PATTERN,
          backgroundRepeat: "repeat",
          backgroundSize: "160px 160px",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(61,0,0,0.15) 0%, rgba(61,0,0,0.75) 75%)",
        }}
      />

      <motion.div
        className="relative z-10 px-4 text-center"
        style={{ opacity, scale }}
        onViewportEnter={() => setStarted(true)}
        viewport={{ margin: "-20% 0px -20% 0px" }}
      >
        <h2
          className="font-script text-4xl leading-tight text-[#fff7ee] sm:text-6xl md:text-7xl"
          style={{
            textShadow:
              "0 4px 18px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.5)",
          }}
        >
          <TypewriterText
            text="I love you, to the moon and back."
            start={started}
            msPerChar={65}
          />
        </h2>
      </motion.div>

      <motion.button
        type="button"
        onClick={handleReturn}
        className="fixed bottom-6 right-6 z-50 animate-fab-pulse rounded-full border border-white/30 bg-white/95 px-5 py-3 font-sans text-sm font-semibold tracking-wide text-maroon shadow-2xl sm:bottom-10 sm:right-10 sm:px-7 sm:py-4 sm:text-base"
        whileHover={{ y: -5, scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        ↑ Go to the start
      </motion.button>
    </section>
  );
}
