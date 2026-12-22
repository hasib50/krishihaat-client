import Link from "next/link";

// The same mark and wordmark are used on every page
export function LogoMark({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs><linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3F7D36" /><stop offset="1" stopColor="#1B3419" /></linearGradient></defs>
      <circle cx="24" cy="24" r="23" fill="url(#logo-bg)" stroke="#E2A614" strokeWidth="1.5" />
      <path d="M12 31.5h24l-3.2 8.5H15.2z" fill="#E2A614" />
      <path d="M24 32V19" stroke="#F4F6EE" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 23c-.6-6.4-5.600-8.600-11-7.400.2 5.600 4.800 8.600 11 7.400z" fill="#F4F6EE" />
      <path d="M24 20c.6-6.400 5.600-8.600 11-7.400-.2 5.600-4.800 8.600-11 7.400z" fill="#F6E3A1" />
    </svg>
  );
}

export default function Logo({ light = false, collapsed = false }) {
  return (
    <Link href="/" aria-label="KrishiHaat home" className="flex items-center gap-3">
      <LogoMark />
      {!collapsed && (
        <span className="flex flex-col leading-tight">
          <span className={`font-display text-2xl font-bold ${light ? "text-white" : "text-primary"}`}>KrishiHaat</span>
          <span className={`text-xs ${light ? "text-white/60" : "text-base-content/60"}`}>কৃষিহাট · মাঠ থেকে ঘরে</span>
        </span>
      )}
    </Link>
  );
}
