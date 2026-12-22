"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, districts } from "@/lib/districts";

export default function Filters() {
  const router = useRouter();
  const params = useSearchParams();

  // Every change goes to the URL and back to page 1, so a reload keeps the same results
  function update(name, value) {
    const next = new URLSearchParams(params.toString());
    value ? next.set(name, value) : next.delete(name);
    next.delete("page");
    router.push(`/batches?${next}`);
  }

  const select = (name, label, options) => (
    <select aria-label={label} value={params.get(name) || ""} onChange={(e) => update(name, e.target.value)} className="select select-bordered bg-white">
      <option value="">{label}</option>
      {options.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}
    </select>
  );

  return (
    <div className="mb-8 grid gap-3 md:grid-cols-4">
      <form className="md:col-span-4 lg:col-span-1" onSubmit={(e) => { e.preventDefault(); update("search", new FormData(e.target).get("search").trim()); }}>
        <input name="search" defaultValue={params.get("search") || ""} placeholder="Search title or crop" aria-label="Search"
          className="input input-bordered w-full bg-white" />
      </form>
      {select("category", "All categories", categories)}
      {select("district", "All districts", districts)}
      {select("sort", "Newest first", [["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["harvest-asc", "Harvest Date: Soonest"]])}
    </div>
  );
}
