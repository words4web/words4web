import { useEffect, useRef } from "react";

const SAND_COLORS = [
  "#FFF1C9",
  "#F7E396",
  "#E5C158",
  "#D4AF37",
  "#B8863B",
  "#8C621B",
];
const DUNE_WIDTH = 280;
const DUNE_HEIGHT = 135;

interface SplashGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

// Deterministic pseudo-random helper so dune texture looks organic, never grid-like
function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function drawDuneShape(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isFrontLip: boolean,
) {
  ctx.save();
  ctx.beginPath();

  if (isFrontLip) {
    // Front sand lip that rises high enough to bury ~45% of the hourglass
    ctx.moveTo(w * 0.06, h);
    ctx.bezierCurveTo(
      w * 0.22,
      h * 0.44,
      w * 0.4,
      h * 0.42,
      w * 0.58,
      h * 0.48,
    );
    ctx.bezierCurveTo(w * 0.76, h * 0.54, w * 0.9, h * 0.68, w, h);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, h * 0.42, 0, h);
    grad.addColorStop(0, "#E5C158");
    grad.addColorStop(0.35, "#C49736");
    grad.addColorStop(0.75, "#8C621B");
    grad.addColorStop(1, "#3D2908");
    ctx.fillStyle = grad;
    ctx.fill();
  } else {
    // Wide, natural back dune ridge
    ctx.moveTo(0, h);
    ctx.bezierCurveTo(
      w * 0.18,
      h * 0.28,
      w * 0.38,
      h * 0.22,
      w * 0.6,
      h * 0.32,
    );
    ctx.bezierCurveTo(w * 0.8, h * 0.42, w * 0.92, h * 0.62, w, h);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, h * 0.22, 0, h);
    grad.addColorStop(0, "#D4AF37");
    grad.addColorStop(0.5, "#9C7022");
    grad.addColorStop(1, "#3A2607");
    ctx.fillStyle = grad;
    ctx.fill();
  }

  // Clip to the dune shape and scatter organic sand grains
  ctx.clip();
  const grainCount = isFrontLip ? 260 : 320;
  for (let i = 0; i < grainCount; i++) {
    const gx = hash(i * 1.13 + (isFrontLip ? 10 : 0)) * w;
    const gy = h * 0.22 + hash(i * 2.71 + (isFrontLip ? 20 : 0)) * (h * 0.78);
    const size = 1 + hash(i * 3.91) * 1.6;
    ctx.fillStyle =
      SAND_COLORS[Math.floor(hash(i * 5.17) * SAND_COLORS.length)];
    ctx.globalAlpha = 0.12 + hash(i * 7.33) * 0.22;
    ctx.beginPath();
    ctx.arc(gx, gy, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function SandDuneBack() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = DUNE_WIDTH * dpr;
    canvas.height = DUNE_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawDuneShape(ctx, DUNE_WIDTH, DUNE_HEIGHT, false);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: DUNE_WIDTH, height: DUNE_HEIGHT }}
      className="pointer-events-none absolute bottom-0 right-0 z-10"
    />
  );
}

export function SandDuneFront({
  impacted,
  reduceMotion,
}: {
  impacted: boolean;
  reduceMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splashedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = DUNE_WIDTH * dpr;
    canvas.height = DUNE_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!impacted || reduceMotion || splashedRef.current) {
      ctx.clearRect(0, 0, DUNE_WIDTH, DUNE_HEIGHT);
      drawDuneShape(ctx, DUNE_WIDTH, DUNE_HEIGHT, true);
      return;
    }

    splashedRef.current = true;

    const grains: SplashGrain[] = Array.from({ length: 75 }, () => {
      const angle = -Math.PI * 0.88 + Math.random() * Math.PI * 0.76;
      const speed = 80 + Math.random() * 165;
      return {
        x: DUNE_WIDTH * (0.56 + (Math.random() - 0.5) * 0.14),
        y: DUNE_HEIGHT * 0.48,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        size: 1.5 + Math.random() * 2.3,
        color: SAND_COLORS[Math.floor(Math.random() * SAND_COLORS.length)],
        alpha: 0.95,
      };
    });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;

      ctx.clearRect(0, 0, DUNE_WIDTH, DUNE_HEIGHT);
      drawDuneShape(ctx, DUNE_WIDTH, DUNE_HEIGHT, true);

      let alive = 0;
      for (const g of grains) {
        if (g.alpha <= 0.02) continue;

        g.vy += 650 * dt;
        g.vx *= 0.985;
        g.vy *= 0.985;
        g.x += g.vx * dt;
        g.y += g.vy * dt;

        if (g.y > DUNE_HEIGHT * 0.68) {
          g.alpha -= dt * 2.2;
        }

        if (g.alpha > 0.02) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, g.alpha);
          ctx.fillStyle = g.color;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [impacted, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: DUNE_WIDTH, height: DUNE_HEIGHT }}
      className="pointer-events-none absolute bottom-0 right-0 z-30"
    />
  );
}
