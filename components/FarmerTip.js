"use client";
import { motion, MotionConfig } from "motion/react";

export default function FarmerTip() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col items-center">
        <motion.p initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="relative rounded-2xl bg-primary px-4 py-3 text-center text-sm font-medium text-white shadow-lg">
          কী কিনবেন বুঝছেন না? AI-এর সাহায্য নিন!
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-primary" />
        </motion.p>
        <motion.svg viewBox="0 0 200 210" className="mt-3 w-44" role="img" aria-label="A cartoon farmer waving"
          animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
          <ellipse cx="100" cy="200" rx="62" ry="7" fill="#2F5D2C" opacity=".15" />
          <path d="M52 200v-48q0-38 48-38t48 38v48Z" fill="#3F7D36" />
          <path d="M82 116l18 30 18-30Z" fill="#F2F5EA" />
          <path d="M70 122q10 40-4 78h16q12-44 0-80Z" fill="#E2A614" />
          <circle cx="100" cy="82" r="35" fill="#C98A5E" />
          <path d="M72 94q28 42 56 0-6 14-28 14T72 94Z" fill="#3A2A20" />
          <circle cx="87" cy="78" r="4" fill="#2A1D15" />
          <circle cx="113" cy="78" r="4" fill="#2A1D15" />
          <path d="M88 93q12 11 24 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 62 100 14l58 48q-58 16-116 0Z" fill="#D9A95B" />
          <path d="M66 57 100 14l34 43M100 14v53" stroke="#B4853C" strokeWidth="2" fill="none" />
          <motion.g style={{ originX: "0%", originY: "100%" }} animate={{ rotate: [0, 14, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
            <path d="M142 150q26-8 28-42" fill="none" stroke="#3F7D36" strokeWidth="16" strokeLinecap="round" />
            <circle cx="171" cy="102" r="11" fill="#C98A5E" />
          </motion.g>
        </motion.svg>
      </div>
    </MotionConfig>
  );
}
