import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { useHeroEntranceMotion } from "./motionHooks";
import { TypewriterText } from "./TypewriterText";

const HERO_TYPEWRITER_DELAY_MS = 1450;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroMotion = useHeroEntranceMotion(scrollYProgress, {
    baseOpacity: 1,
    delay: HERO_TYPEWRITER_DELAY_MS / 1000 - 0.35,
    duration: 0.6,
    fromScale: 0.85,
    exitScale: 0.8,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setStarted(true), HERO_TYPEWRITER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100vh] w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#550000" }}
      aria-label="Hero"
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(61,0,0,0.35) 0%, rgba(61,0,0,0.05) 45%, rgba(61,0,0,0.55) 100%)",
        }}
      />

      <motion.div
        className="relative z-10 px-6 text-center"
        style={{ opacity: heroMotion.opacity, scale: heroMotion.scale }}
      >
        <h1
          className="font-script text-4xl leading-tight text-[#fff7ee] sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            textShadow:
              "0 4px 18px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.5)",
          }}
        >
          <TypewriterText
            text="I love you so much, baby"
            start={started}
            msPerChar={70}
          />
        </h1>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-sans text-xs uppercase tracking-[0.3em] text-white/70"
        style={{ opacity: heroMotion.opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
