"use client";
import { motion, MotionConfig } from "motion/react";
import { useId } from "react";

// one side only; the other side is its mirror
const Wing = ({ fill }) => (
  <motion.g style={{ originX: 1, originY: 0.5 }} animate={{ scaleX: [1, 0.35, 1, 1] }}
    transition={{ duration: 2.4, times: [0, 0.15, 0.3, 1], repeat: Infinity }}>
    <path d="M49 40C40 12 18 2 5 8c-6 14 6 34 22 40 8 3 16 1 22-2Z" fill={fill} stroke="#1d130c" strokeWidth="3" />
    <path d="M49 48C32 46 14 54 14 68c2 14 20 16 28 4 4-6 6-14 7-20Z" fill={fill} stroke="#1d130c" strokeWidth="3" />
    <path d="M49 42 10 12M49 43 9 28M49 45 24 46M49 50 18 66M49 52 32 76" stroke="#1d130c" strokeWidth="1.2" fill="none" />
    <g fill="#fff"><circle cx="9" cy="12" r="1.4" /><circle cx="8" cy="20" r="1.2" /><circle cx="18" cy="70" r="1.4" /><circle cx="25" cy="76" r="1.2" /></g>
  </motion.g>
);

export default function Butterfly() {
  const id = useId(); // two butterflies are on the page, each needs its own gradient
  return (
    <MotionConfig reducedMotion="user">
      <svg viewBox="0 0 100 84" aria-hidden="true" className="pointer-events-none absolute -top-3.5 right-1 h-6 w-7 rotate-12 drop-shadow-md">
        <defs>
          <radialGradient id={id} cx="49" cy="44" r="46" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7a3306" /><stop offset=".45" stopColor="#f07f13" /><stop offset=".9" stopColor="#ffb52e" />
          </radialGradient>
        </defs>
        <Wing fill={`url(#${id})`} />
        <g transform="matrix(-1 0 0 1 100 0)"><Wing fill={`url(#${id})`} /></g>
        <ellipse cx="50" cy="46" rx="2.8" ry="19" fill="#1d130c" />
        <circle cx="50" cy="26" r="3.6" fill="#1d130c" />
        <path d="M49 24Q44 10 37 7M51 24q5-14 12-17" stroke="#1d130c" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </svg>
    </MotionConfig>
  );
}
