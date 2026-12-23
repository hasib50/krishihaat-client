"use client";
import { art } from "@/lib/art";
import Thumb from "@/components/Thumb";
import { useState } from "react";
import Empty from "@/components/Empty";
import StatusBadge from "@/components/StatusBadge";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/api";

const filters = ["all", "confirmed", "dispatched", "delivered", "cancelled", "failed"];

export default function MyOrders() {
  const { data: orders, error } = useApi("/api/orders/my");
  const [filter, setFilter] = useState("all");
  if (error) return <p className="text-error">{error}</p>;
  const shown = orders?.filter((o) => filter === "all" || o.status === filter);
  return (
    <>
      <h1 className="heading mb-4">My orders</h1>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => <button key={f} onClick={() => setFilter(f)} className={`btn btn-sm capitalize ${filter === f ? "btn-primary" : ""}`}>{f}</button>)}
      </div>
      {!orders ? <div className="skeleton h-64 rounded-box" /> : shown.length === 0 ? <Empty text="No orders here yet." /> : (
        <ul className="flex flex-col gap-3">
          {shown.map((o) => (
            <li key={o._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
              <div className="flex items-center gap-3"><Thumb src={o.image || art(null, o.cropName)} name={o.batchTitle} /><div><p className="font-semibold">{o.batchTitle}</p><p className="text-sm opacity-70">{o.farmName}</p></div></div>
              <p>{o.quantityKg} kg</p>
              <p className="font-semibold">৳{o.totalAmount}</p>
              <p className="text-sm">Harvest {formatDate(o.harvestDate)}</p>
              <div className="flex gap-2"><StatusBadge status={o.status} /><StatusBadge status={o.paymentStatus} /></div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
