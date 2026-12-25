"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import Butterfly from "./Butterfly";
import { authClient } from "@/lib/auth-client";

const links = [["/", "Home"], ["/batches", "Harvest Batches"], ["/assistant", "AI Assistant"], ["/about", "About"]];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { data, isPending } = authClient.useSession();
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}
      className={`whitespace-nowrap rounded-full px-3 py-2 font-medium transition ${path === href ? "bg-primary text-primary-content" : "hover:bg-base-200"}`}>
      {label}{href === "/assistant" && <span className="badge badge-secondary badge-xs ml-2">AI</span>}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav className="wrap flex h-20 items-center justify-between gap-2">
        <Logo />
        <div className="hidden shrink-0 gap-1 lg:flex">{items}</div>
        <div className="flex items-center gap-2">
        <form action="/batches" className="relative hidden items-center gap-2 rounded-full bg-base-200 px-4 py-2 xl:flex">
          <Search size={16} className="opacity-50" />
          <input name="search" placeholder="Search harvests" aria-label="Search harvests" className="w-28 bg-transparent text-sm outline-none" />
          <Butterfly />
        </form>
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
            <div className="wrap flex flex-col gap-1 pb-4">
              <form action="/batches" className="relative mb-2 flex items-center gap-2 rounded-full bg-base-200 px-4 py-3 xl:hidden">
                <Search size={16} className="opacity-50" />
                <input name="search" placeholder="Search harvests" aria-label="Search harvests" className="min-w-0 flex-1 bg-transparent outline-none" />
                <Butterfly />
              </form>
              {items}
              {!isPending && !data && (
                <div className="mt-2 grid grid-cols-2 gap-3 border-t border-base-300 pt-4">
                  <Link href="/login" onClick={() => setOpen(false)} className="btn btn-outline btn-primary">Login</Link>
                  <Link href="/register" onClick={() => setOpen(false)} className="btn btn-primary">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
