"use client";
import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function AllBatches() {
  const { data: batches, error } = useApi("/api/admin/batches");
  const [status, setStatus] = useState("all");
  if (error) return <p className="text-error">{error}</p>;
  return (
    <>
      <h1 className="heading mb-4">All batches</h1>
      <div className="mb-6 flex flex-wrap gap-2">{["all", "open", "dispatched", "delivered", "cancelled"].map((t) => <button key={t} onClick={() => setStatus(t)} className={`btn btn-sm capitalize ${status === t ? "btn-primary" : ""}`}>{t}</button>)}</div>
      {!batches ? <div className="skeleton h-64 rounded-box" /> : (
        <ul className="flex flex-col gap-3">
          {batches.filter((b) => status === "all" || b.status === status).map((b) => (
            <li key={b._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md lg:grid-cols-[2fr_1.5fr_1fr_1fr_1fr_auto]">
              <p className="font-semibold">{b.title}</p><p className="text-sm">{b.farmName}<br />{b.operatorName}</p><p>{b.cropName}</p>
              <p className="text-sm">{formatDate(b.harvestDate)}</p><p>{b.totalKg - b.availableKg} / {b.totalKg} kg</p><StatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
