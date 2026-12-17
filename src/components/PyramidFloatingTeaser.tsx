import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function PyramidFloatingTeaser() {
  const [dismissed, setDismissed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("pyramid-teaser-dismissed", "1");
  };

  if (!loaded || dismissed) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3 pointer-events-none">
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, x: 28, scale: 0.94 }
          }
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 0.6,
            delay: shouldReduceMotion ? 0 : 3.0,
            ease: "easeOut",
          }}
          className="pointer-events-auto relative max-w-[260px] rounded-2xl bg-[#120C21]/95 border border-[#E5C158]/45 p-4 shadow-[0_12px_40px_rgba(124,42,232,0.35)] backdrop-blur-xl">
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss Pyramid teaser"
            className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full text-xs text-[#B5A9D1] hover:text-[#F7E396] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer">
            ✕
          </button>

          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">
            PYRAMID • 72-Hour Launch
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#CFC6E3]">
            Go live in <strong className="text-[#F7E396]">72 hours</strong> —
            Free Hosting included.
          </p>
          <a
            href="/pyramid"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7E396] to-[#E5C158] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#090612] shadow-[0_0_16px_rgba(229,193,88,0.35)] hover:scale-[1.03] transition-transform">
            Explore Pyramid →
          </a>
        </motion.div>

        <motion.a
          href="/pyramid"
          aria-label="Explore Pyramid"
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { y: "-85vh", opacity: 0, rotate: -720, scale: 0.7 }
          }
          animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.2 }
              : { duration: 3.2, ease: [0.22, 1, 0.36, 1] }
          }
          className="pointer-events-auto relative shrink-0 block group">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#E5C158]/45 via-[#9D4EDD]/40 to-transparent blur-xl scale-110 animate-pulse"
          />
          <motion.img
            src="/pyramid-hourglass.svg"
            alt="Pyramid Hourglass"
            draggable={false}
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }
            }
            className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 object-contain select-none drop-shadow-[0_0_28px_rgba(229,193,88,0.7)] group-hover:scale-105 transition-transform"
          />
        </motion.a>
      </div>
    </AnimatePresence>
  );
}
