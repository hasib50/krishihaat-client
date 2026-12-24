import Link from "next/link";
import { ShoppingBasket, Sprout, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About | KrishiHaat" };

const steps = [
  ["Choose a harvest", "Browse open batches from verified farmer groups. Each one shows the farm, district, price and harvest date."],
  ["Pre-order in kg", "Pick how many whole kilograms you need. The total is worked out for you before you pay."],
  ["Pay securely", "Pay online with Stripe. Your order is confirmed only after the payment is checked."],
  ["Get it delivered", "After harvest the farmer dispatches your order and you can follow it in your dashboard."],
];
const roles = [
  [ShoppingBasket, "Buyers", "Browse batches, pre-order, pay, track orders and ask the AI Harvest Assistant for suggestions."],
  [Sprout, "Farmer groups", "Get verified, post harvest batches, see who ordered and move each batch from open to delivered."],
  [ShieldCheck, "Admin", "Manages the crop list, verifies farmer groups and watches the platform's numbers."],
];

export default function About() {
  return (
    <div className="beam-zone">
      <section className="bg-accent py-20 text-center text-white">
        <div className="wrap max-w-3xl">
          <h1 className="font-display text-4xl font-bold md:text-6xl">From the farmer to your table, with no middlemen</h1>
          <p className="mt-6 text-lg text-white/80">In Bangladesh, mangoes, lychees, rice, honey and fish often pass through three or four traders before they reach a city buyer. Farmers earn less and buyers pay more for produce they cannot trace. Pre-orders fix both.</p>
        </div>
      </section>
      <section className="wrap py-20">
        <h2 className="heading mb-10">How it works</h2>
        <ol className="grid gap-6 md:grid-cols-2">
          {steps.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 2) * 0.1} className="h-full">
              <li className="flex h-full gap-5 rounded-box border border-base-300 bg-white p-6">
                <span className="font-display text-5xl text-secondary">{i + 1}</span>
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-1 opacity-70">{text}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="bg-base-200 py-20">
        <div className="wrap">
          <h2 className="heading mb-10">Who uses KrishiHaat</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {roles.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-box border border-base-300 bg-white p-6"><Icon className="mb-4 text-primary" size={32} /><h3 className="mb-2 text-xl font-semibold">{title}</h3><p className="opacity-70">{text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap py-20 text-center">
        <h2 className="heading mb-6">Start with this season's harvest</h2>
        <Link href="/batches" className="btn btn-primary btn-lg">Browse Harvests</Link>
      </section>
    </div>
  );
}
