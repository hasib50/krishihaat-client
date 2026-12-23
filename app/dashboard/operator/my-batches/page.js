"use client";
import { art } from "@/lib/art";
import Thumb from "@/components/Thumb";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import ConfirmModal from "@/components/ConfirmModal";
import Empty from "@/components/Empty";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/apiFetch";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

const tabs = ["all", "open", "dispatched", "delivered", "cancelled"];

export default function MyBatches() {
  const [version, setVersion] = useState(0);
  const { data: batches, error } = useApi(`/api/batches/mine?v=${version}`);
  const [tab, setTab] = useState("all");
  const [modal, setModal] = useState(null);

  async function run(request, message) {
    try {
      await request();
      toast.success(message);
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err.message);
    }
    setModal(null);
  }
  const setStatus = (b, status) => run(() => apiFetch(`/api/batches/${b._id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }), `Batch ${status}`);

  if (error) return <p className="text-error">{error}</p>;
  const shown = batches?.filter((b) => tab === "all" || b.status === tab);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="heading">My batches</h1>
        <Link href="/dashboard/operator/add-batch" className="btn btn-secondary">Add a batch</Link>
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`btn btn-sm capitalize ${tab === t ? "btn-primary" : ""}`}>{t} {batches && (t === "all" ? batches.length : batches.filter((b) => b.status === t).length)}</button>)}
      </div>
      {!batches ? <div className="skeleton h-64 rounded-box" /> : shown.length === 0 ? <Empty text="No batches here yet." /> : (
        <ul className="flex flex-col gap-3">
          {shown.map((b) => (
            <li key={b._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md lg:grid-cols-[2fr_1fr_1fr_1fr_auto_auto]">
              <div className="flex items-center gap-3"><Thumb src={b.image || art(b.category, b.cropName)} name={b.title} /><div><p className="font-semibold">{b.title}</p><p className="text-sm opacity-70">{b.cropName}</p></div></div>
              <p className="text-sm">{formatDate(b.harvestDate)}</p>
              <p>{b.totalKg - b.availableKg} / {b.totalKg} kg</p>
              <p>৳{b.pricePerKg}</p>
              <StatusBadge status={b.status} />
              <div className="flex flex-wrap gap-2">
                <Link href={`/dashboard/operator/my-batches/${b._id}`} className="btn btn-sm">View orders</Link>
                {b.status === "open" && <>
                  <button className="btn btn-sm btn-primary" onClick={() => setStatus(b, "dispatched")}>Mark dispatched</button>
                  <Link href={`/dashboard/operator/my-batches/${b._id}/edit`} className="btn btn-sm btn-outline">Edit</Link>
                  <button className="btn btn-sm btn-outline btn-error" onClick={() => setModal({ b, type: "cancel" })}>Cancel</button>
                  <button className="btn btn-sm btn-ghost text-error" onClick={() => setModal({ b, type: "delete" })}>Delete</button>
                </>}
                {b.status === "dispatched" && <button className="btn btn-sm btn-primary" onClick={() => setStatus(b, "delivered")}>Mark delivered</button>}
              </div>
            </li>
          ))}
        </ul>
      )}
      {modal?.type === "cancel" && <ConfirmModal title="Cancel this batch?" text="All paid orders will become Refund Pending. This cannot be undone." confirmLabel="Cancel batch" onClose={() => setModal(null)} onConfirm={() => setStatus(modal.b, "cancelled")} />}
      {modal?.type === "delete" && <ConfirmModal title="Delete this batch?" text="It has no paid orders, so it will be removed for good." confirmLabel="Delete" onClose={() => setModal(null)} onConfirm={() => run(() => apiFetch(`/api/batches/${modal.b._id}`, { method: "DELETE" }), "Batch deleted")} />}
    </>
  );
}
