"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "haatdark" ? "haat" : "haatdark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return (
    <button type="button" onClick={toggle} className="btn btn-ghost btn-circle" aria-label="Switch dark or light mode">
      <Moon size={20} className="dark-hide" /><Sun size={20} className="dark-show" />
    </button>
  );
}
