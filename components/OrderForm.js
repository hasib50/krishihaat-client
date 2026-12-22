"use client";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiFetch";
import { districts } from "@/lib/districts";

const quick = [10, 20, 50, 100];

export default function OrderForm({ batch }) {
  const { data, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState("");
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const kg = Number(qty);
  const kgOk = qty !== "" && Number.isInteger(kg) && kg >= batch.minOrderKg && kg <= batch.availableKg;

  const blocked =
    batch.status !== "open" ? "This batch is not open for orders" :
    new Date(batch.harvestDate) <= new Date() ? "The harvest date has passed" :
    batch.availableKg === 0 ? "Sold out" : null;

  if (isPending) return <div className="skeleton h-14 rounded-full" />;
  if (blocked) return <button disabled className="btn btn-disabled w-full">{blocked}</button>;
  if (!data) return <Link href={`/login?next=/batches/${batch._id}`} className="btn btn-secondary btn-lg w-full">Login to pre-order</Link>;
  if (data.user.role !== "user") return <p className="rounded-box bg-base-200 p-4">Only buyers can place orders.</p>;

  async function submit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const found = {};
    if (form.buyerPhone.replace(/\D/g, "").length < 10) found.phone = "Enter a valid phone number.";
    if (!form.deliveryDistrict) found.district = "Choose a delivery district.";
    if (form.deliveryAddress.trim().length < 6) found.address = "Enter the full delivery address.";
    setErrors(found);
    setTried(true);
    if (Object.keys(found).length || !kgOk) return;
    setBusy(true);
    try {
      const order = await apiFetch("/api/orders", { method: "POST", body: JSON.stringify({ ...form, batchId: batch._id, quantityKg: kg }) });
      const { url } = await apiFetch("/api/payment/checkout", { method: "POST", body: JSON.stringify({ orderId: order._id }) });
      toast.success("Order saved. Redirecting to payment");
      sessionStorage.setItem("lastBatch", batch._id);
      window.location.assign(url);
    } catch (err) {
      toast.error(err.message || "Could not place the order");
      setBusy(false);
    }
  }

  const label = "mb-1 block text-sm font-semibold";
  const input = "input input-bordered w-full bg-white";
  const Error = ({ text }) => text ? <p role="alert" className="mt-1 text-sm text-error">{text}</p> : null;

  return (
    <>
      <button className="btn btn-secondary btn-lg w-full" onClick={() => setOpen(true)}>Pre-order now</button>
      {open && (
        <div className="modal modal-open" role="dialog" aria-modal="true" aria-labelledby="order-title">
          <div className="modal-box max-w-3xl p-6 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 id="order-title" className="font-display text-3xl font-bold">Pre-order this batch</h3>
              <button className="btn btn-ghost btn-circle" aria-label="Close" onClick={() => setOpen(false)}><X /></button>
            </div>
            <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
              <div><label className={label}>Name</label><input value={data.user.name} readOnly className={`${input} bg-base-200`} /></div>
              <div><label className={label}>Email</label><input value={data.user.email} readOnly className={`${input} bg-base-200`} /></div>
              <div><label className={label} htmlFor="phone">Phone</label><input id="phone" name="buyerPhone" defaultValue={data.user.phone || ""} className={input} /><Error text={errors.phone} /></div>
              <div>
                <label className={label} htmlFor="district">Delivery district</label>
                <select id="district" name="deliveryDistrict" defaultValue={data.user.district || ""} className="select select-bordered w-full bg-white">
                  <option value="">Select district</option>{districts.map((d) => <option key={d}>{d}</option>)}
                </select>
                <Error text={errors.district} />
              </div>
              <div className="md:col-span-2"><label className={label} htmlFor="address">Delivery address</label><input id="address" name="deliveryAddress" defaultValue={data.user.address || ""} placeholder="House, road, area" className={input} /><Error text={errors.address} /></div>
              <div>
                <label className={label} htmlFor="qty">Quantity (kg)</label>
                <input id="qty" type="number" step="1" value={qty} onChange={(e) => setQty(e.target.value)} placeholder={`${batch.minOrderKg} to ${batch.availableKg} kg`} className={input} />
                {tried && !kgOk && <Error text={`Enter a whole number from ${batch.minOrderKg} to ${batch.availableKg} kg.`} />}
                <div className="mt-3 flex flex-wrap gap-2">
                  {quick.filter((n) => n >= batch.minOrderKg && n <= batch.availableKg).map((n) => <button key={n} type="button" onClick={() => setQty(String(n))} className="btn btn-sm btn-outline">{n} kg</button>)}
                </div>
              </div>
              <div className="rounded-2xl bg-base-200 p-5">
                <div className="flex justify-between"><span>{kgOk ? kg : 0} kg × ৳{batch.pricePerKg}</span><span>৳{kgOk ? kg * batch.pricePerKg : 0}</span></div>
                <div className="mt-2 flex justify-between"><span>Delivery</span><span>৳{kgOk ? batch.deliveryCharge : 0}</span></div>
                <div className="mt-3 flex justify-between border-t border-base-300 pt-3 text-lg font-bold"><span>Total</span><span>৳{kgOk ? kg * batch.pricePerKg + batch.deliveryCharge : 0}</span></div>
              </div>
              <div className="flex justify-end gap-3 md:col-span-2">
                <button type="button" className="btn" onClick={() => setOpen(false)}>Cancel</button>
                <button disabled={busy} className="btn btn-secondary">{busy ? "Please wait" : "Pay with Stripe"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
