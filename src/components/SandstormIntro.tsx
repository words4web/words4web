import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Wallet, Cloud, Rocket, LayoutTemplate } from "lucide-react";

const SAND_COLORS = [
  "#FFF1C9",
  "#F7E396",
  "#E5C158",
  "#D4AF37",
  "#B8863B",
  "#8C621B",
];

interface StormGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  colorIdx: number;
  phase: number;
  freq: number;
  amp: number;
}

function createGrainSprites(): HTMLCanvasElement[] {
  return SAND_COLORS.map((color) => {
    const sprite = document.createElement("canvas");
    sprite.width = 10;
    sprite.height = 10;
    const sctx = sprite.getContext("2d");
    if (!sctx) return sprite;

    sctx.fillStyle = color;
    sctx.beginPath();
    sctx.ellipse(5, 5, 3.6, 2.8, Math.random() * Math.PI, 0, Math.PI * 2);
    sctx.fill();

    return sprite;
  });
}

export function SandstormIntro({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [svgVisible, setSvgVisible] = useState(false);
  const [stormFinished, setStormFinished] = useState(false);
  const [closed, setClosed] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (!active || closed) return;
    if (shouldReduceMotion) {
      setSvgVisible(true);
      setStormFinished(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sprites = createGrainSprites();
    const grains: StormGrain[] = [];
    const spawnDuration = 1.8;
    const spawnPerSecond = 1200;

    let elapsed = 0;
    let spawnCarry = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const spawnGrain = () => {
      const layer = Math.random();
      const speedScale = 0.6 + layer * 0.9;
      grains.push({
        x: w + Math.random() * 120,
        y: -40 + Math.random() * (h + 60),
        vx: -(800 + Math.random() * 800) * speedScale,
        vy: (35 + Math.random() * 120) * speedScale,
        size: 4.5 + layer * 5.5,
        alpha: 0.4 + layer * 0.5,
        colorIdx: Math.floor(Math.random() * SAND_COLORS.length),
        phase: Math.random() * Math.PI * 2,
        freq: 2.5 + Math.random() * 3.5,
        amp: 25 + Math.random() * 65,
      });
    };

    for (let i = 0; i < 2000; i++) {
      spawnGrain();
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      elapsed += dt;

      if (elapsed >= 0.7 && !svgVisible) {
        setSvgVisible(true);
      }

      if (elapsed >= 1.5 && !stormFinished) {
        setStormFinished(true);
      }

      if (elapsed < spawnDuration) {
        spawnCarry += spawnPerSecond * dt;
        const count = Math.floor(spawnCarry);
        spawnCarry -= count;
        for (let i = 0; i < count; i++) {
          spawnGrain();
        }
      }

      ctx.clearRect(0, 0, w, h);

      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        const swirl = Math.sin(elapsed * g.freq + g.phase) * g.amp;

        g.x += g.vx * dt;
        g.y += (g.vy + swirl) * dt;

        if (g.x < -30 || g.y > h + 30) {
          grains.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = g.alpha;
        ctx.drawImage(sprites[g.colorIdx], g.x, g.y, g.size, g.size);
      }
      ctx.globalAlpha = 1;

      if (elapsed < spawnDuration || grains.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        setStormFinished(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, closed, shouldReduceMotion]);

  if (!active || closed) return null;

  const usps = [
    {
      icon: Wallet,
      badge: "€25 / month",
      label: "Simple pricing",
      sub: "Low setup fee (from ~€100, scope-based).",
      tip: "Predictable monthly plan — 12-month commitment.",
    },
    {
      icon: Cloud,
      badge: "Free Hosting",
      label: "Fully managed",
      sub: "Hosting and maintenance included.",
      tip: "SSL, backups & uptime monitoring covered.",
    },
    {
      icon: Rocket,
      badge: "72 Hours",
      label: "Quick launch",
      sub: "Get your website online quickly.",
      tip: "From template pick to live domain in 3 days.",
    },
    {
      icon: LayoutTemplate,
      badge: "Templates",
      label: "Your style",
      sub: "Choose a design that suits you.",
      tip: "Tailored colors, copy & layout for your brand.",
    },
  ];

  return (
    <div
      aria-hidden={!stormFinished}
      className="fixed inset-0 z-40 w-screen h-screen overflow-hidden select-none flex items-center justify-start">
      <img
        src="/Desert Dunes and Ancient Pyramid.png"
        alt=""
        style={{
          clipPath: svgVisible ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)",
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-[2400ms] ease-out ${
          svgVisible ? "opacity-100" : "opacity-0"
        }`}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {stormFinished && (
        <div className="relative z-10 w-full h-full flex flex-col lg:flex-row items-center">
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -40 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-2/3 h-full flex flex-col justify-center bg-gradient-to-r from-[#0B0814]/95 via-[#0B0814]/88 to-transparent px-8 sm:px-14 lg:px-20 py-10">
            <motion.img
              src="/pyramid-logo.png"
              alt="Pyramid Logo"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.8, y: -12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="h-20 sm:h-24 w-fit object-contain drop-shadow-[0_0_24px_rgba(229,193,88,0.35)]"
            />

            <motion.h2
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Your Website, Built &amp; Hosted on{" "}
              <span className="text-[#F7E396] drop-shadow-[0_0_24px_rgba(124,42,232,0.7)]">
                Subscription
              </span>
            </motion.h2>

            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-3 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Get a custom-designed website on a simple monthly plan — no heavy
              upfront fees, no tech headaches.
            </motion.p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {usps.map((usp, idx) => {
                const Icon = usp.icon;
                return (
                  <motion.div
                    key={usp.label}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.35, delay: 0.25 + idx * 0.08 }}
                    className="group relative rounded-2xl border border-[#7C2AE8]/45 hover:border-[#A855F7] bg-[#120C21]/92 px-6 py-5 backdrop-blur-md transition-all duration-300 shadow-lg hover:shadow-[0_0_28px_rgba(168,85,247,0.4)] overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#9D4EDD]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative flex items-center gap-2 text-sm font-semibold text-white">
                      <Icon className="w-4 h-4 text-[#F7E396] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      <span>{usp.badge}</span>
                    </div>
                    <div className="relative mt-2 text-lg sm:text-xl font-bold text-[#F7E396]">
                      {usp.label}
                    </div>
                    <div className="relative mt-1 text-xs sm:text-sm text-white/85">
                      {usp.sub}
                    </div>
                    <div className="relative mt-3 text-xs font-medium text-[#A855F7]">
                      <span className="group-hover:hidden">
                        Hover to explore →
                      </span>
                      <span className="hidden group-hover:inline text-[#E9D5FF]">
                        {usp.tip}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.58 }}
              className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/pyramid"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_28px_var(--primary)]/50 hover:scale-[1.03] transition-transform">
                Explore Pyramid →
              </a>
              <button
                type="button"
                onClick={() => {
                  document.body.style.overflow = "";
                  setClosed(true);
                }}
                className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs sm:text-sm font-semibold text-white/85 hover:bg-white/10 transition-colors cursor-pointer">
                Back to Home
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.85, x: 30 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hidden lg:flex w-1/3 h-full items-center justify-center pr-6">
            <video
              ref={(el) => {
                if (el) el.playbackRate = 1.5;
              }}
              src="/hourglass.webm"
              autoPlay
              loop
              muted
              playsInline
              className="h-[75vh] w-auto max-w-none object-contain drop-shadow-[0_0_45px_rgba(229,193,88,0.45)]"
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
