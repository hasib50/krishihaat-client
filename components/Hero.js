"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, BadgeCheck, Leaf, Search } from "lucide-react";

const rise = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0 } };

const chips = ["Mango", "Hilsa", "Rice", "Honey", "Chili"];

export default function Hero({ stats }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const go = (q) => router.push(q ? `/batches?search=${encodeURIComponent(q)}` : "/batches");
  return (
    <MotionConfig reducedMotion="user">
      <section className="wrap pt-5">
        <div className="beam relative overflow-hidden rounded-[1.75rem] border border-base-300 bg-base-200">
          <div className="relative h-72 overflow-hidden sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[65%]">
            <img src="/hero.jpg" alt="Farmers holding rice seedlings in a paddy field" className="live-pic h-full w-full object-cover object-right" />
            <div className="absolute inset-0 bg-gradient-to-t from-base-200 via-transparent lg:bg-gradient-to-r" />
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute right-5 top-5 hidden w-48 rounded-box bg-white p-3 text-xs shadow-2xl sm:block">
              <p className="text-xs font-semibold text-primary">Sample pre-order</p>
              <p className="font-semibold">Rajshahi Himsagar</p>
              <div className="my-2 h-2 overflow-hidden rounded-full bg-base-200"><motion.div className="h-full bg-secondary" initial={{ width: 0 }} animate={{ width: "62%" }} transition={{ duration: 1.6, delay: 0.8 }} /></div>
              <div className="flex items-end justify-between"><span>228 kg left</span><b className="text-base text-primary">৳130/kg</b></div>
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute bottom-6 right-6 flex items-center gap-3 rounded-box bg-white p-4 shadow-xl">
              <BadgeCheck className="text-success" size={30} /><p className="font-semibold leading-tight">Verified<br />farmers</p>
            </motion.div>
          </div>
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.13 }} className="relative px-6 pb-10 sm:px-12 lg:w-[55%] lg:py-14">
            <motion.p variants={rise} className="flex items-center gap-2 font-semibold text-primary"><Leaf size={18} />সরাসরি কৃষকের মাঠ থেকে</motion.p>
            <motion.h1 variants={rise} className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
              Fresh From Farm<span className="block text-primary">To Your Home</span>
            </motion.h1>
            <motion.p variants={rise} className="mt-4 max-w-md text-lg opacity-80">
              Pre-order this season's harvest by the kilo.{stats ? ` ${stats.batches} open batches from ${stats.farms} farmer groups.` : ""}
            </motion.p>
            <motion.form variants={rise} onSubmit={(e) => { e.preventDefault(); go(query.trim()); }} className="mt-7 flex max-w-md items-center gap-2 rounded-full bg-white p-2 shadow-xl">
              <Search size={18} className="ml-3 shrink-0 opacity-50" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search mango, honey, hilsa" aria-label="Search batches" className="min-w-0 flex-1 bg-transparent py-2 outline-none" />
              <button className="btn btn-primary btn-sm">Search</button>
            </motion.form>
            <motion.div variants={rise} className="mt-4 flex flex-wrap gap-2">
              {chips.map((c) => <button key={c} onClick={() => go(c)} className="rounded-full border border-primary/30 px-3 py-1 text-sm transition hover:bg-primary hover:text-white">{c}</button>)}
            </motion.div>
            <motion.div variants={rise} className="mt-6 flex flex-wrap gap-3">
              <Link href="/batches" className="btn btn-primary btn-lg">Browse Harvests <ArrowRight size={18} /></Link>
              <Link href="/register" className="btn btn-outline btn-primary btn-lg">Sell Your Harvest</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
