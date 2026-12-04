import { RefObject, useEffect } from "react";
import {
  animate,
  MotionValue,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function useHeroEntranceMotion(
  scrollYProgress: MotionValue<number>,
  {
    baseOpacity = 0.6,
    delay = 0,
    duration = 0.9,
    fromScale = 0.15,
    exitScale = 0.7,
  }: {
    baseOpacity?: number;
    delay?: number;
    duration?: number;
    fromScale?: number;
    exitScale?: number;
  } = {}
) {
  const enterOpacity = useMotionValue(0);
  const enterScale = useMotionValue(fromScale);

  useEffect(() => {
    const opacityControls = animate(enterOpacity, baseOpacity, {
      duration,
      delay,
      ease: EASE_OUT_EXPO,
    });
    const scaleControls = animate(enterScale, 1, {
      duration,
      delay,
      ease: EASE_OUT_EXPO,
    });
    return () => {
      opacityControls.stop();
      scaleControls.stop();
    };
  }, [enterOpacity, enterScale, baseOpacity, duration, delay]);

  const scrollOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, exitScale]);

  const opacity = useTransform(
    [enterOpacity, scrollOpacity],
    (values: number[]) => values[0] * values[1]
  );
  const scale = useTransform(
    [enterScale, scrollScale],
    (values: number[]) => values[0] * values[1]
  );

  return { opacity, scale };
}

export function useSectionScrollMotion(
  target: RefObject<HTMLElement>,
  {
    fadeOutOnExit = false,
    fromScale = 0.85,
  }: {
    fadeOutOnExit?: boolean;
    fromScale?: number;
  } = {}
) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });

  const inputRange = fadeOutOnExit ? [0, 0.32, 0.68, 1] : [0, 0.4, 1, 1];
  const opacityRange = fadeOutOnExit ? [0, 1, 1, 0] : [0, 1, 1, 1];
  const scaleRange = fadeOutOnExit
    ? [fromScale, 1, 1, 0.75]
    : [fromScale, 1, 1, 1];

  const opacity = useTransform(scrollYProgress, inputRange, opacityRange);
  const scale = useTransform(scrollYProgress, inputRange, scaleRange);

  return { opacity, scale, scrollYProgress };
}
