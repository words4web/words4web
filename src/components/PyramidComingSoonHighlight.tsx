import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket, Cloud, LayoutTemplate } from "lucide-react";
import { HourglassOrbital } from "./HourglassOrbital";

const SAND_MOTES = [
  { left: "12%", top: "22%", size: 4, delay: 0, dur: 6, gold: true },
  { left: "24%", top: "74%", size: 3, delay: 1.2, dur: 7.5, gold: false },
  { left: "38%", top: "18%", size: 5, delay: 0.6, dur: 6.8, gold: true },
  { left: "48%", top: "82%", size: 3, delay: 2.1, dur: 8, gold: true },
  { left: "58%", top: "30%", size: 4, delay: 1.5, dur: 7, gold: false },
  { left: "68%", top: "68%", size: 5, delay: 0.4, dur: 6.5, gold: true },
  { left: "78%", top: "20%", size: 3, delay: 2.6, dur: 7.8, gold: false },
  { left: "86%", top: "76%", size: 4, delay: 1.0, dur: 6.2, gold: true },
  { left: "18%", top: "48%", size: 3, delay: 1.9, dur: 7.2, gold: false },
  { left: "92%", top: "42%", size: 4, delay: 0.8, dur: 6.9, gold: true },
];

export function PyramidComingSoonHighlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const orbitalY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      ref={sectionRef}
      id="pyramid-coming-soon"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos({ x: -500, y: -500 })}
      className="relative w-full min-h-0 md:min-h-[460px] flex items-center overflow-hidden bg-gradient-to-br from-[#5b21b6] via-[#5b21b6]/80 to-[#c69c3a]/90 dark:bg-gradient-to-b dark:from-[#090612] dark:via-[#140D26] dark:to-[#090612] py-12 sm:py-16 md:py-20 border-t border-[#c69c3a]/50 dark:border-[#E5C158]/20 transition-colors duration-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(124, 42, 232, 0.14), transparent 65%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 50%, rgba(157, 78, 221, 0.28), transparent 55%), linear-gradient(to right, rgba(229, 193, 88, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(157, 78, 221, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden">
        {SAND_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            animate={{ y: [0, -24, 0], opacity: [0.2, 0.75, 0.2] }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute rounded-full ${
              mote.gold
                ? "bg-[#8F6800] dark:bg-[#E5C158] shadow-[0_0_8px_rgba(229,193,88,0.6)]"
                : "bg-[#7C2AE8] dark:bg-[#9D4EDD] shadow-[0_0_8px_rgba(124,42,232,0.5)]"
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 sm:gap-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#5A189A]/35 dark:border-[#E5C158]/45 hover:border-[#5A189A] dark:hover:border-[#F7E396] bg-white/75 dark:bg-[#E5C158]/10 hover:bg-white/95 dark:hover:bg-[#E5C158]/20 px-4 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#4A148C] dark:text-[#F7E396] backdrop-blur-sm shadow-[0_4px_20px_rgba(90,24,154,0.12)] dark:shadow-[0_0_20px_rgba(229,193,88,0.18)] transition-colors cursor-default">
              <span className="h-2 w-2 rounded-full bg-[#5A189A] dark:bg-[#E5C158] animate-ping" />
              <span>Coming Soon</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 16,
                delay: 0.08,
              }}
              className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-white">
              Your Idea, Live in 72 Hours.{" "}
              <span className="inline-block bg-gradient-to-r from-[#F7E396] via-[#c69c3a] to-[#FFF1C9] dark:from-[#F7E396] dark:via-[#D4AF37] dark:to-[#9D4EDD] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(198,156,58,0.45)] dark:drop-shadow-[0_0_35px_rgba(229,193,88,0.45)] hover:scale-[1.03] transition-transform duration-300">
                No Tech Stress
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 16,
                delay: 0.16,
              }}
              className="mt-5 sm:mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg md:text-xl font-normal dark:font-light leading-relaxed text-white/90 dark:text-[#CFC6E3]">
              A faster, streamlined way to launch your business online.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 16,
                delay: 0.24,
              }}
              className="mt-7 sm:mt-8 relative p-[2px] w-full max-w-md sm:max-w-none sm:w-auto inline-flex rounded-2xl sm:rounded-full bg-[#7C2AE8]/20 dark:bg-[#E5C158]/20 overflow-hidden shadow-[0_10px_32px_rgba(124,42,232,0.12)] dark:shadow-[0_10px_32px_rgba(229,193,88,0.12)]">
              <div className="absolute inset-0 rounded-2xl sm:rounded-full overflow-hidden pointer-events-none">
                <div
                  className="absolute top-1/2 left-1/2 w-[150%] aspect-square animate-border-trace"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, var(--trace-color-1) 300deg, var(--trace-color-2) 335deg, var(--trace-color-3) 360deg)",
                  }}
                />
              </div>
              <div className="relative z-10 w-full sm:w-auto grid grid-cols-3 sm:inline-flex sm:flex-row sm:items-center divide-x divide-[#7C2AE8]/15 dark:divide-[#E5C158]/20 rounded-[14px] sm:rounded-full bg-white/95 dark:bg-[#140D26]/95 backdrop-blur-md overflow-hidden">
                {[
                  { icon: Rocket, label: "Early Bird Pricing" },
                  { icon: LayoutTemplate, label: "Ready-to-Use Templates" },
                  { icon: Cloud, label: "Hosting’s On Us." },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="group flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 px-2 sm:px-5 py-3 text-center sm:text-left text-[11px] leading-tight sm:text-xs md:text-sm font-semibold tracking-wide text-[#1A102B] dark:text-[#F7E396] transition-colors duration-150 hover:bg-[#7C2AE8]/10 dark:hover:bg-[#E5C158]/10 cursor-default sm:whitespace-nowrap">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7C2AE8]/12 dark:bg-[#E5C158]/15 text-[#7C2AE8] dark:text-[#F7E396] transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 16,
                delay: 0.3,
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E396] via-[#E5C158] to-[#c69c3a] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1A102B] shadow-[0_10px_30px_rgba(198,156,58,0.35)] hover:scale-[1.04] hover:shadow-[0_14px_38px_rgba(229,193,88,0.5)] active:scale-[0.98] transition-all duration-150">
              Grab Early Access →
            </motion.a>

            <p className="mt-3 text-xs sm:text-sm font-semibold tracking-wide text-[#FFF1C9] dark:text-[#F7E396]/90">
              Prelaunch Offer Starts — 10th of January 2027
            </p>
          </div>

          <motion.div
            style={{ y: orbitalY }}
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 16,
              delay: 0.15,
            }}
            className="lg:col-span-5 flex justify-center lg:justify-end py-4 sm:py-6">
            <HourglassOrbital textClassName="fill-[#FFF1C9] dark:fill-[#F7E396]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
