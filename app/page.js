import Link from "next/link";
import { HowItWorks, WhyFarmers } from "@/components/HowAndWhy";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import StatsStrip from "@/components/StatsStrip";
import Marquee from "@/components/Marquee";
import Testimonials from "@/components/Testimonials";
import BatchCard from "@/components/BatchCard";
import CropsInSeason from "@/components/CropsInSeason";
import AssistantChat from "@/components/AssistantChat";
import Reveal from "@/components/Reveal";
import { getBatches, getPublicStats } from "@/lib/api";

export const dynamic = "force-dynamic";

const crops = [
  ["Himsagar Mango", "May to July", "🥭", "from-amber-100 to-amber-300", "Himsagar"], ["Langra Mango", "June to July", "🥭", "from-lime-100 to-lime-300", "Langra"],
  ["Chinigura Rice", "November to January", "🌾", "from-yellow-100 to-yellow-300", "Chinigura"], ["Padma Hilsa", "June to October", "🐟", "from-sky-100 to-sky-300", "Hilsa"],
  ["Khalisha Honey", "March to May", "🍯", "from-orange-100 to-orange-300", "Honey"], ["Bogura Red Chili", "December to March", "🌶️", "from-rose-100 to-rose-300", "Chili"],
  ["Khejur Gur", "December to February", "🍯", "from-orange-100 to-amber-300", "Gur"], ["Diamond Potato", "January to March", "🥔", "from-lime-100 to-green-300", "Potato"],
];

export default async function Home() {
  const { batches: open } = await getBatches({ limit: 6, available: 1 });
  const stats = await getPublicStats();
  return (
    <>
      <Hero stats={stats} />
      <Highlights />
      <StatsStrip stats={stats} />
      <section className="wrap py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-1 font-semibold text-primary">এখন অর্ডার চলছে</p><h2 className="heading">Open harvest batches</h2><p className="mt-2 opacity-70">The newest batches from verified farmer groups.</p></div>
          <Link href="/batches" className="btn btn-primary">See all batches</Link>
        </div>
        {open.length === 0 ? <p className="rounded-box border border-dashed border-base-300 py-12 text-center">No open batches right now. Please check again soon.</p> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{open.map((b, i) => <BatchCard key={b.id} batch={b} index={i} />)}</div>
        )}
      </section>
      <Marquee />
      <section id="assistant" className="scroll-mt-24"><AssistantChat /></section>
      <HowItWorks />
      <CropsInSeason crops={crops} />
      <WhyFarmers />
      <Testimonials />
      <section className="wrap py-20">
        <Reveal className="rounded-box bg-accent px-8 py-16 text-center text-white">
          <p className="mb-1 font-semibold text-secondary">টাটকা ফসল, ন্যায্য দাম</p>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Ready for fresher, fairer food?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">Join buyers and farmer groups who skip the middlemen.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/batches" className="btn btn-secondary btn-lg">Browse Harvests</Link>
            <Link href="/register" className="btn btn-outline btn-lg text-white">Sell Your Harvest</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
