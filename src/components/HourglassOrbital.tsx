import { motion } from "framer-motion";

export function HourglassOrbital({
  textClassName = "fill-[#5A189A] dark:fill-[#F7E396]",
}: {
  textClassName?: string;
}) {
  return (
    <div className="relative flex items-center justify-center shrink-0 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[440px] md:h-[440px] lg:w-[400px] lg:h-[400px] xl:w-[500px] xl:h-[500px]">
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <motion.svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] lg:w-[420px] lg:h-[420px] xl:w-[540px] xl:h-[540px] shrink-0 overflow-visible drop-shadow-[0_0_12px_rgba(229,193,88,0.5)]">
          <defs>
            <path
              id="hourglass-circle-path"
              d="M 200, 200 m -176, 0 a 176,176 0 1,1 352,0 a 176,176 0 1,1 -352,0"
            />
          </defs>
          <text
            textLength="1095"
            lengthAdjust="spacing"
            className={`${textClassName} text-[20px] font-black uppercase`}>
            <textPath href="#hourglass-circle-path" startOffset="0%">
              GET YOUR BUSINESS ONLINE IN 72 HOURS • GET YOUR BUSINESS ONLINE IN
              72 HOURS •
            </textPath>
          </text>
        </motion.svg>
      </div>

      <video
        src="/hourglass-compressed.webm"
        autoPlay
        loop
        muted
        playsInline
        className="relative z-10 w-[190px] h-[190px] sm:w-[260px] sm:h-[260px] md:w-[310px] md:h-[310px] lg:w-[280px] lg:h-[280px] xl:w-[360px] xl:h-[360px] object-contain select-none pointer-events-none drop-shadow-[0_0_45px_rgba(229,193,88,0.65)]"
      />
    </div>
  );
}
