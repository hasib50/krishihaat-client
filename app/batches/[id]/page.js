import { notFound } from "next/navigation";
import { MapPin, CalendarDays, Truck } from "lucide-react";
import { art } from "@/lib/art";
import OrderForm from "@/components/OrderForm";
import { getBatch, look, formatDate } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function BatchDetails({ params }) {
  const batch = await getBatch((await params).id);
  if (!batch) notFound();
  const [, tone] = look(batch.category);
  const sold = batch.totalKg - batch.availableKg;
  const facts = [
    [MapPin, batch.district], [CalendarDays, `Harvest on ${formatDate(batch.harvestDate)}`],
    [Truck, `Delivery ৳${batch.deliveryCharge} per order`],
  ];
  return (
    <section className="wrap grid gap-10 py-14 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <div className={`grid aspect-[16/10] place-items-center overflow-hidden rounded-box bg-gradient-to-b ${tone}`}>
          <img src={batch.image || art(batch.category, batch.cropName)} alt={batch.title} className="slow-zoom h-full w-full object-cover" />
        </div>
        <p className="mt-8 text-sm opacity-70">{batch.cropName} · {batch.category}</p>
        <h1 className="heading mt-1">{batch.title}</h1>
        <ul className="my-5 flex flex-wrap gap-x-6 gap-y-2">
          {facts.map(([Icon, text]) => <li key={text} className="flex items-center gap-2"><Icon size={18} />{text}</li>)}
        </ul>
        <p className="max-w-prose leading-relaxed">{batch.description}</p>
        <div className="mt-8 rounded-box border border-base-300 bg-white p-5">
          <p className="font-semibold">{batch.farmName}</p>
          <p className="opacity-70">Operator: {batch.operatorName} · {batch.district}</p>
        </div>
      </div>
      <aside className="h-fit rounded-box border border-base-300 bg-white p-6 shadow-lg lg:sticky lg:top-28">
        <p className="font-display text-4xl font-bold text-primary">৳{batch.pricePerKg}<span className="font-body text-lg font-normal">/kg</span></p>
        <p className="mt-1 text-sm opacity-70">Minimum order {batch.minOrderKg} kg</p>
        <div className="my-4 h-2 overflow-hidden rounded-full bg-base-200">
          <div className="h-full bg-secondary" style={{ width: `${(sold / batch.totalKg) * 100}%` }} />
        </div>
        <p className="mb-5 text-sm">{batch.availableKg} kg left of {batch.totalKg} kg</p>
        <OrderForm batch={batch} />
      </aside>
    </section>
  );
}
