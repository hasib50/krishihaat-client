import { Suspense } from "react";
import BatchCard from "@/components/BatchCard";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import { getBatches } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function Batches({ searchParams }) {
  const params = Object.fromEntries(Object.entries(await searchParams).filter(([, v]) => typeof v === "string" && v));
  const { batches, total, page, totalPages } = await getBatches({ ...params, limit: 9 });
  return (
    <section className="wrap py-16">
      <h1 className="heading mb-2">Harvest batches</h1>
      <p className="mb-8 opacity-70">{total} open {total === 1 ? "batch" : "batches"}</p>
      <Suspense fallback={null}><Filters /></Suspense>
      {batches.length === 0 ? (
        <div className="rounded-box border border-dashed border-base-300 py-20 text-center">
          <p className="text-6xl">🌾</p>
          <p className="mt-4 text-lg">No batches match your search.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{batches.map((b, i) => <BatchCard key={b.id} batch={b} index={i} />)}</div>
      )}
      <Pagination page={page} totalPages={totalPages} params={params} />
    </section>
  );
}
