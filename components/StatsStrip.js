"use client";
import CountUp from "./CountUp";

// Live numbers from the database, overlapping the hero
export default function StatsStrip({ stats }) {
  if (!stats) return null;
  const items = [["Open batches", stats.batches, ""], ["Farmer groups", stats.farms, ""], ["Kg available", stats.kgLeft, ""], ["Districts", stats.districts, ""]];
  return (
    <section className="wrap relative z-10 -mt-12">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-box border border-base-300 bg-base-300 shadow-xl md:grid-cols-4">
        {items.map(([label, value]) => (
          <div key={label} className="bg-white p-6 text-center">
            <p className="font-display text-4xl font-bold text-primary"><CountUp to={value} /></p>
            <p className="text-sm opacity-70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
