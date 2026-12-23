"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, CalendarDays } from "lucide-react";

export default function BatchCard({ batch, index = 0 }) {
  const left = batch.total - batch.sold;
  return (
    <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }} whileHover={{ y: -8 }}
      className="group flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-white hover:shadow-xl">
      <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-b ${batch.tone}`}>
        {batch.image
          ? <img src={batch.image} alt={batch.title} className="slow-zoom absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          : <span role="img" aria-label={batch.title} className="text-8xl transition duration-500 group-hover:scale-125">{batch.icon}</span>}
        {left === 0 && <span className="badge badge-neutral absolute right-4 top-4">Sold Out</span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl font-bold">{batch.title}</h3>
        <p className="opacity-70">{batch.crop} · {batch.farm}</p>
        <div className="flex justify-between text-sm">
          <span className="flex items-center gap-1"><MapPin size={16} />{batch.district}</span>
          <span className="flex items-center gap-1"><CalendarDays size={16} />{batch.date}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-base-200">
          <motion.div className="h-full bg-secondary" initial={{ width: 0 }} whileInView={{ width: `${(batch.sold / batch.total) * 100}%` }}
            viewport={{ once: true }} transition={{ duration: 1.2 }} />
        </div>
        <p className="text-sm">{left} kg left of {batch.total} kg</p>
        <div className="mt-auto flex items-center justify-between">
          <p className="font-display text-3xl font-bold text-primary">৳{batch.price}<span className="font-body text-base font-normal">/kg</span></p>
          <Link href={`/batches/${batch.id}`} className="btn btn-primary btn-sm">View details</Link>
        </div>
      </div>
    </motion.article>
  );
}
