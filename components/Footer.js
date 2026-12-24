import Link from "next/link";
import { Sprout, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import Logo from "./Logo";
import { categories } from "@/lib/districts";

// The new X logo (lucide only has the old bird)
const XLogo = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const quick = [["/", "Home"], ["/batches", "Harvest Batches"], ["/assistant", "AI Assistant"], ["/about", "About"], ["/login", "Login"], ["/register", "Register"]];
const socials = [[XLogo, "X", "https://x.com"], [Facebook, "Facebook", "https://www.facebook.com"], [Instagram, "Instagram", "https://www.instagram.com"], [Youtube, "YouTube", "https://www.youtube.com"]];
const heading = "mb-4 font-display text-lg font-bold text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-accent text-white/80">
  <span className="bee" aria-hidden="true"><span className="inline-block -scale-x-100">🐝</span></span>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className="block h-10 w-full bg-base-100 text-accent"><path fill="currentColor" d="M0 30C240 70 480 0 720 25s480 45 720 0v35H0Z" /></svg>
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4">Pre-order the season's harvest straight from verified farmer groups.</p>
          <p className="mt-2 text-secondary">মাঠ থেকে সরাসরি আপনার ঘরে</p>
          <div className="mt-5 flex gap-3">
            {socials.map(([Icon, name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-secondary hover:text-accent"><Icon className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className={heading}>Quick links</h3>
          <ul className="flex flex-col gap-2">{quick.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-secondary">{label}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className={heading}>Crop categories</h3>
          <ul className="flex flex-col gap-2">{categories.map((c) => <li key={c}><Link href={`/batches?category=${encodeURIComponent(c)}`} className="hover:text-secondary">{c}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className={heading}>Contact</h3>
          <ul className="flex flex-col gap-3">
            <li className="flex gap-3"><Mail size={18} className="mt-1 shrink-0" />hello@krishihaat.com</li>
            <li className="flex gap-3"><Phone size={18} className="mt-1 shrink-0" />+880 1700 000000</li>
            <li className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0" />House 12, Road 4, Dhanmondi, Dhaka</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">© {new Date().getFullYear()} KrishiHaat. All rights reserved.</p>
    </footer>
  );
}
