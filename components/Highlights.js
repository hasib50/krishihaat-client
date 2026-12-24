import Link from "next/link";
import { Truck, ShieldCheck, Sprout, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

const features = [[Truck, "Harvest delivery", "After picking"], [ShieldCheck, "Secure payment", "Stripe checkout"], [BadgeCheck, "Verified farms", "Admin checked"], [Sprout, "Traceable", "Farm and district"]];
const cats = [["Fruit", "amrapali-mango.jpg"], ["Vegetable", "diamond-potato.jpg"], ["Rice & Grain", "katarivog-rice.jpg"], ["Fish", "padma-hilsa.jpg"], ["Honey & Dairy", "sundarbans-khalisha-honey.jpg"], ["Spice", "bogura-red-chili.jpg"]];

export default function Highlights() {
  return (
    <div className="wrap">
      <div className="grid gap-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 0.08}>
            <div className="group flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary transition group-hover:rotate-12 group-hover:bg-primary group-hover:text-white"><Icon /></span>
              <p className="font-semibold leading-tight">{title}<span className="block text-sm font-normal opacity-60">{text}</span></p>
            </div>
          </Reveal>
        ))}
      </div>
      <h2 className="heading mb-6 mt-8">Shop by category</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {cats.map(([name, img], i) => (
          <Reveal key={name} delay={i * 0.07}>
            <Link href={`/batches?category=${encodeURIComponent(name)}`} className="lift group block overflow-hidden rounded-box border border-base-300 bg-white text-center">
              <div className="aspect-square overflow-hidden"><img src={`/crops/${img}`} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></div>
              <p className="py-3 text-sm font-semibold">{name}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
