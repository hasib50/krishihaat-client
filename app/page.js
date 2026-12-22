import Link from "next/link";
import { ShieldCheck, Sprout, Wallet, Truck } from "lucide-react";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import Marquee from "@/components/Marquee";
import Testimonials from "@/components/Testimonials";
import BatchCard from "@/components/BatchCard";
import AssistantChat from "@/components/AssistantChat";
import Reveal from "@/components/Reveal";
import { getBatches, getPublicStats } from "@/lib/api";

export const dynamic = "force-dynamic";

const steps = [["Choose a harvest", "See the farm, district and harvest date."], ["Pre-order in kg", "Book the amount your family needs."], ["Pay securely", "Checkout through Stripe."], ["Get it delivered", "Your order ships after harvest."]];
const crops = [
  ["Himsagar Mango", "May to July", "🥭", "from-amber-100 to-amber-300", "Himsagar"], ["Langra Mango", "June to July", "🥭", "from-lime-100 to-lime-300", "Langra"],
  ["Chinigura Rice", "November to January", "🌾", "from-yellow-100 to-yellow-300", "Chinigura"], ["Padma Hilsa", "June to October", "🐟", "from-sky-100 to-sky-300", "Hilsa"],
  ["Khalisha Honey", "March to May", "🍯", "from-orange-100 to-orange-300", "Honey"], ["Bogura Red Chili", "December to March", "🌶️", "from-rose-100 to-rose-300", "Chili"],
  ["Khejur Gur", "December to February", "🍯", "from-orange-100 to-amber-300", "Gur"], ["Diamond Potato", "January to March", "🥔", "from-lime-100 to-green-300", "Potato"],
];
// same order as the crops list
const pictures = ["fruit", "fruit", "rice", "fish", "honey", "spice", "gur", "vegetable"];
const trust = [
  [ShieldCheck, "Verified farmer groups", "Every operator is checked by our admin before posting a batch."],
  [Wallet, "A fairer price", "Fewer middlemen, so farmers earn more and you pay less."],
  [Sprout, "Know your source", "See the farm, district and harvest date before you order."],
  [Truck, "Delivered after harvest", "Your produce is picked, packed and sent fresh."],
];

export default async function Home() {
  const { batches: open } = await getBatches({ limit: 6, available: 1 });
  const stats = await getPublicStats();
  return (
    <>
      <Hero stats={stats} />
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
      <section id="how" className="scroll-mt-24 bg-base-200 py-20">
        <div className="wrap">
          <p className="mb-1 font-semibold text-primary">কীভাবে কাজ করে</p>
          <h2 className="heading mb-10">How KrishiHaat works</h2>
          <ol className="grid gap-8 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-4 border-dashed border-secondary pt-5">
                <Reveal delay={i * 0.12}>
                  <span className="font-display text-4xl text-primary">{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                  <p className="opacity-70">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap py-20">
        <p className="mb-1 font-semibold text-primary">মৌসুমের ফসল</p>
        <h2 className="heading">Crops in season</h2>
        <p className="mb-10 mt-2 opacity-70">Tap a crop to see its open batches.</p>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {crops.map(([name, season, icon, tone, search], i) => (
            <Reveal key={name} delay={(i % 4) * 0.08}>
              <Link href={`/batches?search=${search}`} className="group block overflow-hidden rounded-box border border-base-300 bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`aspect-[4/3] overflow-hidden bg-gradient-to-b ${tone}`}><img src={`/crops/${pictures[i]}.svg`} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-4"><p className="font-semibold">{name}</p><p className="text-sm opacity-70">{season}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-base-200 py-20">
        <div className="wrap">
          <p className="mb-1 font-semibold text-primary">কেন কৃষকের কাছ থেকে</p>
          <h2 className="heading mb-10">Why buy from farmers</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-box border border-base-300 bg-white p-6">
                  <Icon className="mb-4 text-primary" size={32} />
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="opacity-70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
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
