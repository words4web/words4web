import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";
import { Wallet, Cloud, Rocket, LayoutTemplate } from "lucide-react";

function CountUp({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

const HERO_USPS = [
  {
    icon: Wallet,
    badge: "£25 / month",
    label: "Simple pricing",
    sub: "Low setup fee (from ~£100, scope-based).",
    tip: "Predictable monthly plan — 12-month commitment.",
  },
  {
    icon: Cloud,
    badge: "Free Hosting",
    label: "Fully managed",
    sub: "SSL, backups & maintenance included.",
    tip: "Uptime monitoring & technical support covered.",
  },
  {
    icon: Rocket,
    badge: "72 Hours",
    label: "Quick launch",
    sub: "Get your business online quickly.",
    tip: "From template pick to live domain in 3 days.",
  },
  {
    icon: LayoutTemplate,
    badge: "Multiple Templates",
    label: "Your style",
    sub: "Business, E-commerce & Portfolio.",
    tip: "Tailored colors, copy & layout for your brand.",
  },
];

export function PyramidHeroCards() {
  return (
    <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
      {HERO_USPS.map((usp, idx) => {
        const Icon = usp.icon;
        return (
          <motion.div
            key={usp.label}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 16,
              delay: 0.1 + idx * 0.08,
            }}>
            <div className="group relative h-full rounded-2xl p-[1.5px] overflow-hidden transition-all duration-150 hover:-translate-y-2.5 hover:scale-[1.03] active:scale-[0.98] shadow-xl hover:shadow-[0_0_38px_rgba(168,85,247,0.5)] cursor-default">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0_240deg,#A855F7_300deg,#F7E396_340deg,transparent_360deg)] animate-[spin_5s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite]"
              />
              <div className="relative h-full rounded-[15px] bg-[#120C21]/95 [html.pyramid-light_&]:bg-white/90 px-7 py-7 backdrop-blur-md overflow-hidden transition-colors duration-300">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#9D4EDD]/20 [html.pyramid-light_&]:from-[#7C2AE8]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 -left-1/2 w-1/3 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-[20deg] group-hover:left-[130%] transition-all duration-700 ease-out"
                />
                <div className="relative flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#7C2AE8]/20 [html.pyramid-light_&]:bg-[#7C2AE8]/10 border border-[#E5C158]/35 [html.pyramid-light_&]:border-[#7C2AE8]/30 group-hover:border-[#F7E396] [html.pyramid-light_&]:group-hover:border-[#7C2AE8] transition-colors">
                    <Icon className="w-5 h-5 text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white/90 [html.pyramid-light_&]:text-[#1A102B]/90">
                    {usp.badge === "£25 / month" ? (
                      <CountUp to={25} prefix="£" suffix=" / month" />
                    ) : usp.badge === "72 Hours" ? (
                      <CountUp to={72} suffix=" Hours" />
                    ) : (
                      usp.badge
                    )}
                  </span>
                </div>
                <div className="relative mt-4 text-xl sm:text-2xl font-extrabold text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800] group-hover:translate-x-1 transition-transform duration-150">
                  {usp.label}
                </div>
                <div className="relative mt-1.5 text-sm text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66] leading-relaxed">
                  {usp.sub}
                </div>
                <div className="relative mt-4 text-xs font-semibold text-[#A855F7] [html.pyramid-light_&]:text-[#7C2AE8]">
                  <span className="group-hover:hidden">Hover to explore →</span>
                  <span className="hidden group-hover:inline text-[#F7E396] [html.pyramid-light_&]:text-[#5A189A]">
                    {usp.tip}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
