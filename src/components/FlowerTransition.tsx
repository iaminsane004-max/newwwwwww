import { useEffect, useMemo, useRef } from "react";
import flower01Orange from "../assets/flowers/flower-01-orange.png";
import flower02Yellow from "../assets/flowers/flower-02-yellow.png";
import flower03Red from "../assets/flowers/flower-03-red.png";
import flower04Green from "../assets/flowers/flower-04-green.png";
import flower05Mint from "../assets/flowers/flower-05-mint.png";
import flower06White from "../assets/flowers/flower-06-white.png";
import flower07Taupe from "../assets/flowers/flower-07-taupe.png";
import flower08Blue from "../assets/flowers/flower-08-blue.png";
import flower09Purple from "../assets/flowers/flower-09-purple.png";
import flower10Pink from "../assets/flowers/flower-10-pink.png";

const FLOWER_IMAGES = [
  flower01Orange,
  flower02Yellow,
  flower03Red,
  flower04Green,
  flower05Mint,
  flower06White,
  flower07Taupe,
  flower08Blue,
  flower09Purple,
  flower10Pink,
];

const BLOOM_DURATION_MS = 6000;
const CURTAIN_DURATION_MS = 6000;
const TOTAL_DURATION_MS = BLOOM_DURATION_MS + CURTAIN_DURATION_MS;

const SPACING_FACTOR = 0.5;
const RING_FACTOR = 0.5;
const SIZE_MULTIPLIER = 1.18;
const TARGET_COUNT = 480;
const MIN_SIZE = 64;
const MAX_SIZE = 240;
const MAX_FLOWERS = 900;

interface SpiralPoint {
  angleRad: number;
  radius: number;
}

interface FlowerSpec {
  img: string;
  size: number;
  angleRad: number;
  radiusTarget: number;
  sweepRad: number;
  delay: number;
  duration: number;
  spinDuration: number;
  spinDirection: 1 | -1;
  finalX: number;
  finalY: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function generateSpiralPoints(maxRadius: number): {
  points: SpiralPoint[];
  flowerSize: number;
} {
  const area = Math.PI * maxRadius * maxRadius;
  let flowerSize = Math.sqrt(
    area / (TARGET_COUNT * SPACING_FACTOR * RING_FACTOR)
  );
  flowerSize *= SIZE_MULTIPLIER;
  flowerSize = Math.min(MAX_SIZE, Math.max(MIN_SIZE, flowerSize));

  const arcStep = flowerSize * SPACING_FACTOR;
  const spiralSlope = (flowerSize * RING_FACTOR) / (2 * Math.PI);
  const maxTheta = maxRadius / spiralSlope + 2 * Math.PI;
  const points: SpiralPoint[] = [{ angleRad: 0, radius: 0 }];
  const dTheta = 0.006;

  let theta = dTheta;
  let prevRadius = 0;
  let accumulatedArc = 0;

  while (theta <= maxTheta && points.length < MAX_FLOWERS) {
    const r = spiralSlope * theta;
    const dr = r - prevRadius;
    const ds = Math.sqrt(dr * dr + r * dTheta * (r * dTheta));
    accumulatedArc += ds;
    if (accumulatedArc >= arcStep) {
      points.push({ angleRad: theta, radius: r });
      accumulatedArc = 0;
    }
    prevRadius = r;
    theta += dTheta;
  }

  return { points, flowerSize };
}

function generateFlowers(maxRadius: number): FlowerSpec[] {
  const { points, flowerSize } = generateSpiralPoints(maxRadius);
  const flowers: FlowerSpec[] = [];
  const minDur = 900;
  const maxDur = 1400;
  const maxDelay = Math.max(0, BLOOM_DURATION_MS - maxDur - 80);
  const total = points.length;

  for (let i = 0; i < total; i++) {
    const pt = points[i];
    const progress = total > 1 ? i / (total - 1) : 0;
    const size = flowerSize * (1 + Math.random() * 0.15);
    const sweepRad = ((60 + Math.random() * 120) * Math.PI) / 180;
    const delay = progress * maxDelay;
    const duration = minDur + Math.random() * (maxDur - minDur);
    const spinDuration = 1.4 + Math.random() * 2.2;
    const spinDirection: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
    const finalX = pt.radius * Math.cos(pt.angleRad);
    const finalY = pt.radius * Math.sin(pt.angleRad);

    flowers.push({
      img: FLOWER_IMAGES[i % FLOWER_IMAGES.length],
      size,
      angleRad: pt.angleRad,
      radiusTarget: pt.radius,
      sweepRad,
      delay,
      duration,
      spinDuration,
      spinDirection,
      finalX,
      finalY,
    });
  }

  return flowers;
}

export function FlowerTransition({
  onCovered,
  onComplete,
}: {
  onCovered: () => void;
  onComplete: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const flowerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const onCoveredRef = useRef(onCovered);
  const onCompleteRef = useRef(onComplete);
  onCoveredRef.current = onCovered;
  onCompleteRef.current = onComplete;

  const flowers = useMemo(() => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1920;
    const h = typeof window !== "undefined" ? window.innerHeight : 1080;
    const maxRadius = (Math.sqrt(w * w + h * h) / 2) * 1.05;
    return generateFlowers(maxRadius);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let startTime: number | null = null;
    let coveredFired = false;
    const viewportWidth = window.innerWidth;

    const updateBloom = (elapsed: number) => {
      for (let i = 0; i < flowers.length; i++) {
        const flower = flowers[i];
        const el = flowerRefs.current[i];
        if (!el) continue;

        const localElapsed = elapsed - flower.delay;
        if (localElapsed <= 0) {
          el.style.opacity = "0";
          el.style.transform =
            "translate(-50%, -50%) translate(0px, 0px) scale(0.15)";
          continue;
        }

        const t = Math.min(localElapsed / flower.duration, 1);
        const eased = easeOutCubic(t);
        const r = flower.radiusTarget * eased;
        const angle = flower.angleRad - flower.sweepRad * (1 - eased);
        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);
        const fade = Math.min(localElapsed / 200, 1);
        const scale = 0.15 + 0.85 * fade;

        el.style.opacity = String(fade);
        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
      }
    };

    const startCurtainSplit = () => {
      for (let i = 0; i < flowers.length; i++) {
        const flower = flowers[i];
        const el = flowerRefs.current[i];
        if (!el) continue;

        const side = flower.finalX < 0 ? "left" : "right";
        const distance = viewportWidth + flower.size * 1.5;
        const deltaX = side === "left" ? -distance : distance;
        const targetX = flower.finalX + deltaX;

        el.style.transition = `transform ${CURTAIN_DURATION_MS}ms cubic-bezier(0.6, 0, 0.4, 1)`;
        el.style.transform = `translate(-50%, -50%) translate(${targetX}px, ${flower.finalY}px) scale(1)`;
      }
    };

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      if (elapsed < BLOOM_DURATION_MS) {
        updateBloom(elapsed);
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (!coveredFired) {
        updateBloom(BLOOM_DURATION_MS);
        coveredFired = true;
        onCoveredRef.current();
        requestAnimationFrame(() => startCurtainSplit());
      }
    };

    rafId = requestAnimationFrame(tick);
    const completeTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, TOTAL_DURATION_MS + 60);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(completeTimer);
    };
  }, [flowers]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] overflow-hidden"
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      {flowers.map((flower, index) => (
        <div
          key={index}
          ref={(el) => {
            flowerRefs.current[index] = el;
          }}
          className="absolute left-1/2 top-1/2"
          style={{
            width: flower.size,
            height: flower.size,
            opacity: 0,
            transform:
              "translate(-50%, -50%) translate(0px, 0px) scale(0.15)",
            willChange: "transform, opacity",
          }}
        >
          <img
            src={flower.img}
            alt=""
            draggable={false}
            className="flower-spin h-full w-full select-none"
            style={{
              animationDuration: `${flower.spinDuration}s`,
              animationDirection:
                flower.spinDirection === 1 ? "normal" : "reverse",
              objectFit: "contain",
            }}
          />
        </div>
      ))}
    </div>
  );
}
