import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { art } from "@/lib/art";
import Reveal from "./Reveal";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// "December to March" wraps over the new year
function inSeason(season) {
  const [from, to] = season.split(" to ").map((m) => months.indexOf(m));
  const now = new Date().getMonth();
  return from <= to ? now >= from && now <= to : now >= from || now <= to;
}

export default function CropsInSeason({ crops }) {
  return (
    <section className="wrap py-20">
      <div className="text-center">
        <p className="mb-1 font-semibold text-primary">মৌসুমের ফসল</p>
        <h2 className="heading">Crops in season</h2>
        <p className="mt-2 opacity-70">Tap a crop to see its open batches.</p>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {crops.map(([name, season, , , search], i) => (
          <Reveal key={name} delay={(i % 4) * 0.08}>
            <Link href={`/batches?search=${search}`} className="group relative block aspect-[4/5] overflow-hidden rounded-box shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
              <img src={art(null, name)} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              {inSeason(season) && <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-black">এখন মৌসুম</span>}
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-primary opacity-0 transition duration-300 group-hover:rotate-45 group-hover:opacity-100 group-focus-visible:opacity-100"><ArrowUpRight size={18} /></span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-base font-semibold md:text-lg">{name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80 md:text-sm"><CalendarDays size={14} className="shrink-0" />{season}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
