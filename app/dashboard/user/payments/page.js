"use client";
import Empty from "@/components/Empty";
import StatusBadge from "@/components/StatusBadge";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/api";

export default function Payments() {
  const { data: payments, error } = useApi("/api/payment/my");
  if (error) return <p className="text-error">{error}</p>;
  return (
    <>
      <h1 className="heading mb-6">Payment history</h1>
      {!payments ? <div className="skeleton h-64 rounded-box" /> : payments.length === 0 ? <Empty text="No payments yet." /> : (
        <ul className="flex flex-col gap-3">
          {payments.map((p) => (
            <li key={p._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md md:grid-cols-[1.5fr_1fr_2fr_1fr_1fr_auto]">
              <p className="font-semibold">{p.cropName}</p>
              <p>৳{p.amount}</p>
              <p className="break-all text-sm">{p.tranId}</p>
              <p className="capitalize">{p.cardType || "-"}</p>
              <p className="text-sm">{formatDate(p.createdAt)}</p>
              <StatusBadge status={p.status} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
