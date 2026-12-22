"use client";
import { motion } from "motion/react";

const drift = (x, duration) => ({ animate: { x: [0, x, 0] }, transition: { duration, repeat: Infinity, ease: "easeInOut" } });
const frond = (x, y, dx, dy) => `M${x} ${y} q${dx} ${dy - 14} ${dx * 1.6} ${dy}`;
const palm = (x) => (
  <g key={x}>
    <path d={`M${x} 350 Q${x + 6} 305 ${x + 2} 266`} stroke="#6B4A2B" strokeWidth="7" fill="none" strokeLinecap="round" />
    {[[-36, 14], [36, 14], [-28, -6], [28, -6], [0, -22]].map(([dx, dy], i) => <path key={i} d={frond(x + 2, 266, dx, dy)} stroke="#3F7D36" strokeWidth="6" fill="none" strokeLinecap="round" />)}
  </g>
);

const sprigs = [-16, -8, 0, 8, 16];
const farmer = (x, y, size, delay, shirt) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-10 -52 L-16 0 M10 -52 L16 0" stroke="#8A5A3B" strokeWidth="8" strokeLinecap="round" />
    <path d="M-18 -68 H18 L15 -28 H-15Z" fill="#2F5F8A" />
    <g className="farmer-work" style={{ animationDelay: `${delay}s` }}>
      <path d="M-17 -68 Q-20 -112 0 -112 Q20 -112 17 -68Z" fill={shirt} />
      <circle cy="-126" r="15" fill="#B97A52" />
      <circle cx="-5" cy="-126" r="1.8" fill="#3A2414" /><circle cx="6" cy="-126" r="1.8" fill="#3A2414" />
      <path d="M-5 -119 q5 5 11 0" stroke="#3A2414" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M-32 -132 L0 -156 L32 -132 Q0 -142 -32 -132Z" fill="#E8C266" stroke="#9A7426" strokeWidth="2" />
      {sprigs.map((d) => <path key={d} d={`M28 -82 q${d / 3} -22 ${d} -44`} stroke="#5FAE3E" strokeWidth="4" fill="none" strokeLinecap="round" />)}
      <path d="M-13 -102 Q0 -72 26 -82 M13 -102 Q24 -96 30 -84" stroke="#B97A52" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M22 -80 h14" stroke="#7A5A22" strokeWidth="5" />
    </g>
  </g>
);

// An animated paddy field: swaying crops, drifting clouds, a sailing boat and a turning sun
export default function FarmScene() {
  return (
    <svg viewBox="0 0 600 500" role="img" aria-label="Farmers holding rice seedlings in a sunny paddy field beside a river" className="h-full w-full">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3CF" /><stop offset="1" stopColor="#F7DE9A" /></linearGradient>
      </defs>
      <rect width="600" height="500" fill="url(#sky)" />
      <g className="sun-spin">{Array.from({ length: 12 }, (_, i) => <line key={i} x1="470" y1="40" x2="470" y2="56" stroke="#F2B632" strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 30} 470 110)`} />)}</g>
      <motion.circle cx="470" cy="110" r="48" fill="#F2B632" animate={{ r: [48, 52, 48] }} transition={{ duration: 4, repeat: Infinity }} />
      <motion.g {...drift(40, 18)} fill="#FFFFFF" opacity="0.85"><ellipse cx="120" cy="90" rx="42" ry="14" /><ellipse cx="150" cy="78" rx="28" ry="14" /></motion.g>
      <motion.g {...drift(-30, 22)} fill="#FFFFFF" opacity="0.7"><ellipse cx="320" cy="150" rx="34" ry="11" /><ellipse cx="340" cy="141" rx="22" ry="11" /></motion.g>
      <motion.path d="M200 120 q6 -8 12 0 q6 -8 12 0" stroke="#5B4636" strokeWidth="2" fill="none" {...drift(60, 9)} />
      <motion.path d="M240 145 q5 -7 10 0 q5 -7 10 0" stroke="#5B4636" strokeWidth="2" fill="none" {...drift(50, 11)} />
      <path d="M0 300 Q150 232 300 290 T600 270 V500 H0Z" fill="#B7D08A" />
      <path d="M0 340 Q200 282 380 335 T600 322 V500 H0Z" fill="#93BD6B" />
      <rect x="395" y="294" width="52" height="34" fill="#EBD9AE" /><polygon points="387,296 421,266 455,296" fill="#8E8A86" /><rect x="414" y="308" width="13" height="20" fill="#6B4A2B" />
      {palm(70)}{palm(535)}
      <path d="M0 362 Q300 330 600 356 V398 H0Z" fill="#E4B422" />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={14 + i * 27} cy={366 + (i % 3) * 8} r="2.5" fill="#FFF0A0" />)}
      <path d="M0 398 Q150 378 300 394 T600 388 V436 H0Z" fill="#79A9C8" />
      <motion.path d="M60 414 q30 -8 60 0 M330 410 q30 -8 60 0" stroke="#D7ECF7" strokeWidth="3" fill="none" strokeLinecap="round" {...drift(-26, 6)} />
      <motion.g {...drift(70, 14)}><polygon points="250,360 250,398 282,398" fill="#FFF8E5" stroke="#5B4636" strokeWidth="2" /><path d="M236 398h58l-8 12h-42z" fill="#5B3A22" /></motion.g>
      <rect y="434" width="600" height="66" fill="#4B8B3C" />
      {farmer(150, 468, 1.15, 0, "#D9523F")}
      {farmer(272, 456, 0.85, 1.2, "#F4F1E4")}
      {Array.from({ length: 42 }, (_, i) => <path key={i} className="field-sway" style={{ animationDelay: `${(i % 7) * 0.25}s` }} d={`M${6 + i * 14} 500 q3 -30 0 -${54 + (i % 4) * 6}`} stroke={i % 2 ? "#2F6B2A" : "#3F7D36"} strokeWidth="4" fill="none" strokeLinecap="round" />)}
    </svg>
  );
}
