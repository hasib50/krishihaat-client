"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Download } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/apiFetch";
import { formatDate } from "@/lib/api";
import { downloadReceipt } from "@/lib/receipt";

const Pill = ({ children, filled }) => (
  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${filled ? "bg-primary text-white" : "bg-secondary/25 text-amber-800"}`}>{children}</span>
);

export default function Success() {
  const [state, setState] = useState({ loading: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id");
    apiFetch(`/api/payment/confirm?session_id=${id}`)
      .then((order) => setState({ order }))
      .catch((error) => error.status === 402 ? window.location.replace("/payment/fail") : setState({ error: error.message }));
  }, []);

  const { loading, order, error } = state;
  if (loading) return <div className="wrap max-w-xl py-20"><div className="skeleton h-96 rounded-[2rem]" /></div>;
  if (error) return (
    <div className="wrap max-w-lg py-24 text-center">
      <h1 className="heading mb-4">We could not confirm the payment</h1>
      <p className="mb-6">{error}. If money was taken, it will not be kept for an unconfirmed order.</p>
      <Link href="/batches" className="btn btn-primary">Back to batches</Link>
    </div>
  );

  const refund = order.paymentStatus === "refund_pending";
  const rows = [
    ["Batch", <b key="b">{order.batchTitle}</b>],
    ["Quantity", <b key="q">{order.quantityKg} kg</b>],
    ["Amount paid", <b key="a">৳{order.totalAmount}</b>],
    ["Expected harvest", <b key="h">{formatDate(order.harvestDate)}</b>],
    ["Transaction ID", <b key="t" className="break-all font-mono text-xs">{order.tranId}</b>],
    ["Status", <span key="s" className="flex gap-2"><Pill>{refund ? "Cancelled" : "Confirmed"}</Pill><Pill filled>{refund ? "Refund pending" : "Paid"}</Pill></span>],
  ];

  async function receipt() {
    setSaving(true);
    try {
      await downloadReceipt(order);
      toast.success("Receipt downloaded");
    } catch {
      toast.error("Could not create the receipt. Please try again.");
    }
    setSaving(false);
  }

  return (
    <div className="wrap max-w-xl py-16">
      <div className="rounded-[2rem] border border-base-300 bg-white p-8 text-center shadow-xl md:p-10">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-base-200 text-primary"><Check size={36} strokeWidth={3} /></span>
        <h1 className="mt-6 font-display text-4xl font-bold">{refund ? "Sold out, refund pending" : "Pre-order confirmed"}</h1>
        <p className="mx-auto mt-3 max-w-md opacity-70">
          {refund
            ? "Someone paid for the last kg a moment before you, so this order could not be confirmed. Your payment will be refunded."
            : `${order.farmName} will harvest and dispatch your order. You can follow it in My Orders.`}
        </p>
        <dl className="mt-8 overflow-hidden rounded-2xl bg-base-100 text-left">
          {rows.map(([k, v], i) => (
            <div key={k} className={`flex items-center justify-between gap-4 px-5 py-4 ${i ? "border-t border-base-300" : ""}`}>
              <dt className="opacity-70">{k}</dt><dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/user/orders" className="btn btn-primary">My orders</Link>
          <Link href="/batches" className="btn btn-outline">Keep browsing</Link>
          {!refund && <button onClick={receipt} disabled={saving} className="btn btn-secondary"><Download size={18} />{saving ? "Preparing..." : "Download receipt"}</button>}
        </div>
      </div>
    </div>
  );
}
