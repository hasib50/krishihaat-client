"use client";
import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function Transactions() {
  const { data: payments, error } = useApi("/api/admin/payments");
  const [status, setStatus] = useState("all");
  if (error) return <p className="text-error">{error}</p>;
  const revenue = payments?.filter((p) => p.status === "VALID").reduce((n, p) => n + p.amount, 0) || 0;
  return (
    <>
      <h1 className="heading mb-2">Transactions</h1>
      <p className="mb-4">Total valid revenue: <b className="text-xl text-primary">৳{revenue}</b></p>
      <div className="mb-6 flex gap-2">{["all", "VALID", "FAILED", "CANCELLED"].map((t) => <button key={t} onClick={() => setStatus(t)} className={`btn btn-sm ${status === t ? "btn-primary" : ""}`}>{t}</button>)}</div>
      {!payments ? <div className="skeleton h-64 rounded-box" /> : (
        <ul className="flex flex-col gap-3">
          {payments.filter((p) => status === "all" || p.status === status).map((p) => (
            <li key={p._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md lg:grid-cols-[1.6fr_1.4fr_1fr_0.8fr_0.8fr_1fr_auto]">
              <p className="break-all text-sm">{p.tranId}</p><p className="text-sm">{p.buyerEmail}</p><p className="text-sm">{p.operatorEmail}</p>
              <p>{p.cropName}</p><p className="font-semibold">৳{p.amount}</p><p className="text-sm capitalize">{p.cardType || "-"} · {formatDate(p.createdAt)}</p><StatusBadge status={p.status} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
