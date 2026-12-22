"use client";
import BackToBatch from "@/components/BackToBatch";
import { useEffect } from "react";
import { apiFetch } from "@/lib/apiFetch";

export default function Cancel() {
  useEffect(() => {
    const order = new URLSearchParams(window.location.search).get("order");
    apiFetch("/api/payment/cancel", { method: "POST", body: JSON.stringify({ orderId: order }) }).catch(() => {});
  }, []);
  return (
    <div className="wrap max-w-lg py-24 text-center">
      <p className="text-5xl">🌧️</p>
      <h1 className="heading my-4">Payment cancelled</h1>
      <p className="mb-6">Nothing was charged. You can pre-order again whenever you like.</p>
      <BackToBatch />
    </div>
  );
}
