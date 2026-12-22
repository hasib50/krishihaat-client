"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/apiFetch";

export default function Success() {
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("session_id");
    apiFetch(`/api/payment/confirm?session_id=${id}`)
      .then((order) => setState({ order }))
      .catch((error) => error.status === 402 ? window.location.replace("/payment/fail") : setState({ error: error.message }));
  }, []);

  const { loading, order, error } = state;
  if (loading) return <div className="wrap max-w-lg py-24"><div className="skeleton h-64 rounded-box" /></div>;
  if (error) return (
    <div className="wrap max-w-lg py-24 text-center">
      <h1 className="heading mb-4">We could not confirm the payment</h1>
      <p className="mb-6">{error}. If money was taken, it will not be kept for an unconfirmed order.</p>
      <Link href="/batches" className="btn btn-primary">Back to batches</Link>
    </div>
  );
  const refund = order.paymentStatus === "refund_pending";
  return (
    <div className="wrap max-w-lg py-24">
      <div className="rounded-box border border-base-300 bg-white p-8 shadow-lg">
        <p className="text-5xl">{refund ? "😔" : "🎉"}</p>
        <h1 className="heading my-3">{refund ? "Sold out, refund pending" : "Order confirmed"}</h1>
        {refund && <p className="mb-4">Someone paid for the last kg a moment before you, so this order could not be confirmed. Your payment will be refunded.</p>}
        <dl className="grid grid-cols-2 gap-2">
          <dt className="opacity-70">Batch</dt><dd>{order.batchTitle}</dd>
          <dt className="opacity-70">Quantity</dt><dd>{order.quantityKg} kg</dd>
          <dt className="opacity-70">Amount</dt><dd>৳{order.totalAmount}</dd>
          <dt className="opacity-70">Transaction</dt><dd className="break-all">{order.tranId}</dd>
        </dl>
        <Link href="/dashboard/user/orders" className="btn btn-primary mt-6">Go to My Orders</Link>
      </div>
    </div>
  );
}
