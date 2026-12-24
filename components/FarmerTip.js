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
        <motion.img src="/farmer-woman.png" alt="A cartoon woman farmer" className="mt-3 h-72 w-auto object-contain drop-shadow-xl"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/farmer.jpg"; }}
          style={{ originY: 1 }} animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </MotionConfig>
  );
}
