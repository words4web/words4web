import { motion } from "framer-motion";

export function PyramidComingSoonHighlight() {
  return (
    <section
      id="pyramid-coming-soon"
      className="relative w-full min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden bg-gradient-to-b from-[#090612] via-[#140D26] to-[#090612] py-24 md:py-36 border-t border-[#E5C158]/15"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 50%, rgba(157, 78, 221, 0.28), transparent 55%), linear-gradient(to right, rgba(229, 193, 88, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(157, 78, 221, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E5C158]/40 bg-[#E5C158]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F7E396] backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#E5C158] animate-ping" />
              <span>Launching Soon</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white"
            >
              Countdown to{" "}
              <span className="bg-gradient-to-r from-[#F7E396] via-[#D4AF37] to-[#9D4EDD] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(229,193,88,0.35)]">
                Pyramid
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-2xl text-lg md:text-xl font-light leading-relaxed text-[#CFC6E3]"
            >
              Something extraordinary is in the works. Stay tuned —{" "}
              <span className="font-semibold text-[#F7E396]">
                coming soon.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-5 text-xs md:text-sm uppercase tracking-[0.2em] text-[#D6CEE8]/75 font-semibold"
            >
              <span>Coming Soon</span>
              <span className="h-1 w-1 rounded-full bg-[#E5C158]/60" />
              <span>Stay Tuned</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full p-[1.5px] bg-[conic-gradient(from_0deg,transparent_0%,rgba(229,193,88,0.75)_25%,transparent_50%,rgba(157,78,221,0.55)_75%,transparent_100%)]"
              >
                <div className="w-full h-full rounded-full bg-[#090612]/90" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-5 rounded-full border border-dashed border-[#E5C158]/40"
              />
              <motion.div
                animate={{ scale: [1, 1.04, 1], opacity: [0.45, 0.85, 0.45] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-10 rounded-full border border-[#9D4EDD]/40 shadow-[0_0_25px_rgba(229,193,88,0.2)]"
              />
              <motion.img
                src="/pyramid-hourglass.svg"
                alt="Pyramid Coming Soon"
                draggable={false}
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="relative z-10 w-36 h-36 md:w-44 md:h-44 object-contain select-none pointer-events-none drop-shadow-[0_0_28px_rgba(229,193,88,0.55)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
