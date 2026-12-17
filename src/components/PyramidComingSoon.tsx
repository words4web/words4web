import { motion } from "framer-motion";

export function PyramidComingSoon() {
  return (
    <section
      id="pyramid"
      className="relative w-full min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden bg-gradient-to-b from-[#090612] via-[#120B22] to-[#090612] py-24 md:py-36">
      {/* Gold & Purple Ambient Lighting & Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(229, 193, 88, 0.25), transparent 60%), linear-gradient(to right, rgba(229, 193, 88, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(157, 78, 221, 0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />
      <div className="pointer-events-none absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[780px] rounded-full bg-[#7C2AE8]/15 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left: Grand Editorial Typography */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-300 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <span>Coming Soon</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95] text-white">
              Project{" "}
              <span className="bg-gradient-to-r from-[#F7E396] via-[#D4AF37] to-[#9D4EDD] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(229,193,88,0.35)]">
                Pyramid
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-2xl text-lg md:text-2xl font-light leading-relaxed text-[#CFC6E3]">
              Take your business online in just{" "}
              <span className="font-semibold text-[#F7E396]">
                72 hours
              </span>{" "}
              with{" "}
              <span className="font-semibold text-[#F7E396]">
                FREE hosting
              </span>{" "}
              and ready-made subscription plans.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="/pyramid"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7E396] to-[#E5C158] px-7 py-3.5 text-sm font-bold uppercase tracking-widest text-[#090612] shadow-[0_0_25px_rgba(229,193,88,0.35)] hover:scale-[1.03] transition-transform">
                Explore Plans &amp; Pre-Book →
              </a>
              <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm uppercase tracking-[0.18em] text-[#D6CEE8]/80 font-semibold">
                <span>Live in 72 Hours</span>
                <span className="h-1 w-1 rounded-full bg-[#E5C158]/60" />
                <span>Free Hosting</span>
                <span className="h-1 w-1 rounded-full bg-[#E5C158]/60" />
                <span>Pre-Booking Open</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Grand Golden Hourglass Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80">
              {/* Outer golden halo rings with animated round borders */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full p-[1.5px] bg-[conic-gradient(from_0deg,transparent_0%,rgba(251,191,36,0.75)_25%,transparent_50%,rgba(245,158,11,0.5)_75%,transparent_100%)]">
                <div className="w-full h-full rounded-full bg-[#0d0a06]/90" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-5 rounded-full border border-dashed border-amber-300/40"
              />
              <motion.div
                animate={{ scale: [1, 1.04, 1], opacity: [0.45, 0.85, 0.45] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-10 rounded-full border border-amber-400/35 shadow-[0_0_25px_rgba(245,158,11,0.2)]"
              />
              <div className="absolute inset-12 rounded-full bg-gradient-to-tr from-amber-500/20 to-yellow-300/10 blur-2xl" />

              {/* Custom Grand Hourglass SVG */}
              <svg
                viewBox="0 0 120 140"
                className="relative z-10 w-36 h-44 md:w-44 md:h-52 drop-shadow-[0_0_25px_rgba(245,158,11,0.45)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient
                    id="goldFrame"
                    x1="0"
                    y1="0"
                    x2="120"
                    y2="140"
                    gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <linearGradient
                    id="goldSand"
                    x1="60"
                    y1="30"
                    x2="60"
                    y2="120"
                    gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                </defs>

                {/* Top & Bottom Plates */}
                <rect
                  x="20"
                  y="10"
                  width="80"
                  height="6"
                  rx="3"
                  fill="url(#goldFrame)"
                />
                <rect
                  x="20"
                  y="124"
                  width="80"
                  height="6"
                  rx="3"
                  fill="url(#goldFrame)"
                />

                {/* Glass Outline */}
                <path
                  d="M30 16 H90 C90 46 66 62 60 70 C66 78 90 94 90 124 H30 C30 94 54 78 60 70 C54 62 30 46 30 16 Z"
                  stroke="url(#goldFrame)"
                  strokeWidth="2.5"
                  fill="rgba(245, 158, 11, 0.06)"
                />

                {/* Top Sand */}
                <path
                  d="M38 30 H82 C80 46 66 58 60 64 C54 58 40 46 38 30 Z"
                  fill="url(#goldSand)"
                  opacity="0.85"
                />

                {/* Falling Sand Stream (Animated) */}
                <motion.line
                  x1="60"
                  y1="64"
                  x2="60"
                  y2="112"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  animate={{ strokeDashoffset: [0, -16] }}
                  transition={{
                    duration: 0.7,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                {[0, 0.25, 0.5].map((delay, i) => (
                  <motion.circle
                    key={i}
                    cx="60"
                    r="1.8"
                    fill="#FEF08A"
                    initial={{ cy: 66, opacity: 0 }}
                    animate={{ cy: [66, 108], opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay,
                      ease: "easeIn",
                    }}
                  />
                ))}

                {/* Bottom Sand Mound */}
                <path
                  d="M35 122 C42 104 54 100 60 100 C66 100 78 104 85 122 H35 Z"
                  fill="url(#goldSand)"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
