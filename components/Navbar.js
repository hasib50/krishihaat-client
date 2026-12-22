"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sprout } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const links = [["/", "Home"], ["/batches", "Harvest Batches"], ["/assistant", "AI Assistant"], ["/about", "About"]];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
      className={`rounded-full px-5 py-2 font-medium transition ${path === href ? "bg-primary text-primary-content" : "hover:bg-base-200"}`}>
      {label}{href === "/assistant" && <span className="badge badge-secondary badge-xs ml-2">AI</span>}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav className="wrap flex h-20 items-center justify-between gap-2">
        <Logo />
        <div className="hidden gap-1 lg:flex">{items}</div>
        <div className="flex items-center gap-2">
        <ThemeToggle />
        <UserMenu />
        <button className="btn btn-ghost btn-circle lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden">
            <div className="wrap flex flex-col gap-1 pb-4">{items}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
