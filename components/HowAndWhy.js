import { Search, Scale, CreditCard, Truck, ShieldCheck, Wallet, Sprout } from "lucide-react";
import Reveal from "./Reveal";

const steps = [[Search, "Choose a harvest", "See the farm, district and harvest date."], [Scale, "Pre-order in kg", "Book the amount your family needs."], [CreditCard, "Pay securely", "Checkout through Stripe."], [Truck, "Get it delivered", "Your order ships after harvest."]];
const trust = [[ShieldCheck, "Verified farmer groups", "Every operator is checked by our admin before posting a batch."], [Wallet, "A fairer price", "Fewer middlemen, so farmers earn more and you pay less."], [Sprout, "Know your source", "See the farm, district and harvest date before you order."], [Truck, "Delivered after harvest", "Your produce is picked, packed and sent fresh."]];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-base-200 py-20">
      <div className="wrap">
        <div className="text-center">
          <p className="mb-1 font-semibold text-primary">কীভাবে কাজ করে</p>
          <h2 className="heading">How KrishiHaat works</h2>
        </div>
        <div className="relative mt-16">
          <div className="absolute left-[12%] right-[12%] top-0 hidden border-t-2 border-dashed border-secondary lg:block" />
          <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([Icon, title, text], i) => (
              <li key={title}>
                <Reveal delay={i * 0.12} className="h-full">
                  <div className="lift group relative h-full rounded-box border border-base-300 bg-white px-5 pb-7 pt-12 text-center">
                    <span className="absolute -top-8 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full border-4 border-base-200 bg-primary text-white transition duration-300 group-hover:bg-secondary">
                      <Icon size={26} />
                    </span>
                    <p className="text-sm font-semibold text-secondary">Step {i + 1}</p>
                    <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm opacity-70">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function WhyFarmers() {
  return (
    <section className="bg-base-200 py-20">
      <div className="wrap grid items-stretch gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="group relative h-full min-h-[22rem] overflow-hidden rounded-box">
            <img src="/hero.jpg" alt="Farmers in a paddy field" className="absolute inset-0 h-full w-full object-cover object-right transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B3419] via-[#1B3419]/40 to-transparent" />
            <div className="absolute bottom-0 p-7 text-white">
              <p className="mb-1 font-semibold text-secondary">কেন কৃষকের কাছ থেকে</p>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Why buy from farmers</h2>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {trust.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i * 0.1} className="h-full">
              <div className="lift group h-full rounded-box border border-base-300 bg-white p-6">
                <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition duration-300 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-white">
                  <Icon size={28} />
                </span>
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-sm opacity-70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
