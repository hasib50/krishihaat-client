"use client";
import { use } from "react";
import Empty from "@/components/Empty";
import StatusBadge from "@/components/StatusBadge";
import { useApi } from "@/lib/useApi";

export default function BatchOrders({ params }) {
  const { id } = use(params);
  const { data: orders, error } = useApi(`/api/batches/${id}/orders`);
  const { data: batch } = useApi(`/api/batches/${id}`);
  if (error) return <p className="text-error">{error}</p>;
  if (!orders) return <div className="skeleton h-64 rounded-box" />;
  const paid = orders.filter((o) => o.paymentStatus === "paid");
  const summary = [
    ["Total orders", orders.length], ["Kg sold", paid.reduce((n, o) => n + o.quantityKg, 0)],
    ["Kg left", batch ? batch.availableKg : "-"], ["Revenue", `৳${paid.reduce((n, o) => n + o.totalAmount, 0)}`],
  ];
  return (
    <>
      <h1 className="heading mb-6">{batch?.title || "Batch orders"}</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map(([label, value]) => <div key={label} className="rounded-box border border-base-300 bg-white p-5"><p className="opacity-70">{label}</p><p className="font-display text-3xl font-bold">{value}</p></div>)}
      </div>
      {orders.length === 0 ? <Empty text="No buyers yet." /> : (
        <ul className="flex flex-col gap-3">
          {orders.map((o) => (
            <li key={o._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 lg:grid-cols-[1.2fr_1fr_2fr_0.7fr_0.8fr_auto]">
              <p className="font-semibold">{o.buyerName}</p><p>{o.buyerPhone}</p>
              <p className="text-sm">{o.deliveryAddress}, {o.deliveryDistrict}</p>
              <p>{o.quantityKg} kg</p><p>৳{o.totalAmount}</p>
              <div className="flex gap-2"><StatusBadge status={o.status} /><StatusBadge status={o.paymentStatus} /></div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
