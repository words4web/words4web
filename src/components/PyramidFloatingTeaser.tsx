import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SandDuneBack, SandDuneFront } from "./SandDuneCanvas";
import { SandstormIntro } from "./SandstormIntro";

export function PyramidFloatingTeaser() {
  const [dismissed, setDismissed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [impacted, setImpacted] = useState(false);
  const [stage, setStage] = useState<"dune" | "centerJump" | "storm">("dune");
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (sessionStorage.getItem("pyramid-teaser-dismissed") === "1") {
      setDismissed(true);
      return;
    }

    const onLoad = () => setLoaded(true);
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (shouldReduceMotion) {
      setImpacted(true);
      return;
    }

    // Trigger impact splash right as the hourglass hits the sand (~2.15s into the 3.0s ease-out)
    const timer = window.setTimeout(() => setImpacted(true), 2150);
    return () => window.clearTimeout(timer);
  }, [loaded, shouldReduceMotion]);

  // 5-second idle timer after landing in the dune
  useEffect(() => {
    if (!impacted || stage !== "dune" || shouldReduceMotion) return;
    const timer = window.setTimeout(() => setStage("centerJump"), 5000);
    return () => window.clearTimeout(timer);
  }, [impacted, stage, shouldReduceMotion]);

  const triggerCenterJump = () => {
    if (stage === "dune" && impacted && !shouldReduceMotion) {
      setStage("centerJump");
    }
  };

  if (!loaded || dismissed) return null;

  return (
    <AnimatePresence>
      {stage === "storm" && <SandstormIntro active />}

      {stage === "centerJump" && (
        <div className="fixed inset-0 z-[9998] pointer-events-none flex items-center justify-center">
          <motion.img
            src="/hourglass.webp"
            alt="Pyramid Hourglass"
            draggable={false}
            initial={{
              x: "38vw",
              y: "38vh",
              scale: 0.9,
              rotate: 0,
              opacity: 1,
            }}
            animate={{
              x: 0,
              y: 0,
              scale: 3.4,
              rotate: [
                0, 720, 704, 736, 704, 736, 704, 736, 704, 736, 705, 735, 706,
                734, 708, 732, 720,
              ],
              opacity: 1,
            }}
            transition={{
              duration: 2.8,
              x: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 2.8, ease: "easeInOut" },
              rotate: {
                duration: 2.8,
                times: [
                  0, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.68, 0.72, 0.76,
                  0.8, 0.84, 0.88, 0.92, 0.96, 1,
                ],
                ease: "linear",
              },
            }}
            onAnimationComplete={() => setStage("storm")}
            className="w-28 h-28 object-contain select-none drop-shadow-[0_0_55px_rgba(229,193,88,0.9)]"
          />
        </div>
      )}

      {stage === "dune" && (
        <div
          onMouseEnter={triggerCenterJump}
          className="fixed bottom-0 right-0 z-50 pointer-events-auto w-[380px] h-[270px] sm:w-[420px] sm:h-[290px]">
          {/* Cloud-like Treasure Popup */}
          {impacted && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.65, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 250, damping: 20, delay: 0.15 }
              }
              className="pointer-events-auto absolute bottom-[112px] right-[128px] sm:right-[148px] z-40 w-[290px] sm:w-[310px]">
              <div className="relative px-10 pt-8 pb-7 text-center">
                {/* True SVG Cloud Silhouette */}
                <svg
                  viewBox="0 0 280 165"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_14px_32px_rgba(124,42,232,0.45)]">
                  <path
                    d="M 52 140
                     C 22 140, 8 122, 12 98
                     C 4 76, 22 52, 48 52
                     C 56 26, 86 12, 118 22
                     C 138 6, 178 8, 196 32
                     C 226 26, 256 44, 258 72
                     C 276 88, 272 122, 246 134
                     C 236 144, 214 146, 192 142
                     C 164 152, 124 150, 102 142
                     C 84 146, 66 144, 52 140 Z"
                    fill="rgba(18, 12, 33, 0.96)"
                    stroke="rgba(229, 193, 88, 0.6)"
                    strokeWidth="2"
                  />
                </svg>

                <div className="relative z-10 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E5C158]">
                  ✦ Explore This Treasure
                </div>
                <p className="relative z-10 mt-1 text-[11px] leading-snug text-[#CFC6E3]">
                  Uncover <strong className="text-[#F7E396]">PYRAMID</strong> —
                  72h launch &amp; free hosting.
                </p>
                <a
                  href="/pyramid"
                  className="relative z-10 mt-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7E396] to-[#E5C158] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#090612] shadow-[0_0_16px_rgba(229,193,88,0.35)] hover:scale-[1.03] transition-transform">
                  Explore Pyramid →
                </a>
              </div>

              {/* Thought-bubble trail pointing to the sand-embedded hourglass */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 right-6 w-3.5 h-3.5 rounded-full bg-[#120C21]/95 border border-[#E5C158]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 right-2 w-2 h-2 rounded-full bg-[#120C21]/95 border border-[#E5C158]/50"
              />
            </motion.div>
          )}

          {/* Back Sand Dune */}
          <SandDuneBack />

          {/* Falling Hourglass (sinks halfway into the dune at z-20) */}
          <motion.a
            href="/pyramid"
            aria-label="Explore Pyramid"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 4 }
                : { y: "-85vh", opacity: 0, rotate: -720, scale: 0.7 }
            }
            animate={{ y: 4, opacity: 1, rotate: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.2 }
                : { duration: 3.0, ease: [0.22, 1, 0.36, 1] }
            }
            className="pointer-events-auto absolute bottom-2 right-[66px] z-20 block group">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#E5C158]/45 via-[#9D4EDD]/40 to-transparent blur-xl scale-110 animate-pulse"
            />
            <img
              src="/hourglass.webp"
              alt="Pyramid Hourglass"
              draggable={false}
              className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 object-contain select-none drop-shadow-[0_0_28px_rgba(229,193,88,0.7)] group-hover:scale-105 transition-transform"
            />
          </motion.a>

          {/* Front Sand Dune Lip + Impact Splash */}
          <SandDuneFront
            impacted={impacted}
            reduceMotion={shouldReduceMotion}
          />

          {/* Subtle Idle Treasure Shimmer on Dune */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-30 w-[280px] h-[135px]">
              <span className="absolute bottom-[46px] right-[145px] w-1 h-1 rounded-full bg-[#FFF1C9] shadow-[0_0_6px_#FFF1C9] animate-pulse" />
              <span
                className="absolute bottom-[32px] right-[92px] w-1.5 h-1.5 rounded-full bg-[#F7E396] shadow-[0_0_8px_#F7E396] animate-pulse"
                style={{ animationDelay: "0.9s" }}
              />
              <span
                className="absolute bottom-[54px] right-[52px] w-1 h-1 rounded-full bg-[#FFF1C9] shadow-[0_0_6px_#FFF1C9] animate-pulse"
                style={{ animationDelay: "1.7s" }}
              />
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
