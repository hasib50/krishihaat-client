"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Search, Wheat } from "lucide-react";

const rise = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
const chips = ["Mango", "Hilsa", "Rice", "Honey", "Chili"];

export default function Hero({ stats }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const go = (q) => router.push(q ? `/batches?search=${encodeURIComponent(q)}` : "/batches");

  return (
    <section className="relative overflow-hidden bg-accent text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="wrap relative grid items-center gap-14 pb-28 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
          <motion.p variants={rise} className="mb-3 text-lg text-secondary">সরাসরি কৃষকের মাঠ থেকে আপনার ঘরে</motion.p>
          <motion.span variants={rise} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            {stats ? `${stats.batches} open batches from ${stats.farms} farmer groups` : "Farm-to-home pre-orders"}
          </motion.span>
          <motion.h1 variants={rise} className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Reserve the harvest while it is{" "}
            <span className="bg-[linear-gradient(transparent_65%,#E2A614_65%)] px-1">still growing</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-xl text-lg text-white/80">Order by the kilo from verified farmer groups across Bangladesh. Pay now, receive it fresh after picking.</motion.p>
          <motion.form variants={rise} onSubmit={(e) => { e.preventDefault(); go(query.trim()); }} className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-2 text-base-content shadow-2xl">
            <Search size={20} className="ml-3 shrink-0 opacity-50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a crop, e.g. mango, honey, hilsa" aria-label="Search batches" className="min-w-0 flex-1 bg-transparent px-1 py-2 outline-none" />
            <button className="btn btn-primary">Search <ArrowRight size={16} /></button>
          </motion.form>
          <motion.div variants={rise} className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm text-white/60">Popular:</span>
            {chips.map((c) => <button key={c} onClick={() => go(c)} className="rounded-full border border-white/20 px-3 py-1 text-sm transition hover:border-secondary hover:text-secondary">{c}</button>)}
          </motion.div>
          <motion.div variants={rise} className="mt-8 flex flex-wrap gap-4">
            <Link href="/batches" className="btn btn-secondary btn-lg">Browse Harvests</Link>
            <Link href="/register" className="btn btn-outline btn-lg text-white">Sell Your Harvest</Link>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative mx-auto w-full max-w-xl pb-8">
          <div className="relative aspect-[6/5] overflow-hidden rounded-[2rem] border-4 border-white/10 shadow-2xl">
            <motion.img src="/hero.jpg" alt="Farmers holding rice seedlings in a paddy field at sunrise" className="h-full w-full object-cover object-right" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.5, ease: "easeOut" }} />
            <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-white">AI generated image</span>
          </div>
          <motion.div animate={{ y: [0, -8, 0], rotate: [3, 1, 3] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -bottom-2 right-3 w-64 rounded-2xl bg-white p-4 text-base-content shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Sample pre-order</p>
            <p className="font-display text-lg font-bold">Rajshahi Himsagar</p>
            <div className="my-2 h-2 overflow-hidden rounded-full bg-base-200"><motion.div className="h-full bg-secondary" initial={{ width: 0 }} animate={{ width: "62%" }} transition={{ duration: 1.6, delay: 0.8 }} /></div>
            <div className="flex items-end justify-between text-sm"><span>372 kg booked<br />228 kg left</span><b className="font-display text-2xl text-primary">৳130/kg</b></div>
          </motion.div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-5 top-12 flex items-center gap-3 rounded-box bg-white p-3 pr-5 text-base-content shadow-xl">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-success"><BadgeCheck /></span><span className="text-sm font-semibold">Verified farmers</span>
          </motion.div>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -left-5 bottom-10 hidden items-center gap-3 rounded-box bg-white p-3 pr-5 text-base-content shadow-xl sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/30"><Wheat /></span><span className="text-sm font-semibold">Fresh after harvest</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
