"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/apiFetch";
import { uploadImage } from "@/lib/uploadImage";
import { districts } from "@/lib/districts";
import { useApi } from "@/lib/useApi";

const numbers = [["totalKg", "Total kg"], ["pricePerKg", "Price per kg (৳)"], ["minOrderKg", "Minimum order (kg)"], ["deliveryCharge", "Delivery charge (৳)"]];

// With a batch it edits, without one it creates
export default function BatchForm({ batch, operator }) {
  const router = useRouter();
  const { data: crops } = useApi("/api/crops");
  const [busy, setBusy] = useState(false);
  const [writing, setWriting] = useState(false);
  const formRef = useRef(null);
  const descRef = useRef(null);

  async function writeWithAi() {
    const f = formRef.current.elements;
    const crop = f.cropId ? f.cropId.selectedOptions[0]?.text : batch?.cropName;
    setWriting(true);
    try {
      const { description } = await apiFetch("/api/ai/describe", { method: "POST", body: JSON.stringify({ cropName: crop, district: f.district.value, keywords: `${f.title.value} ${descRef.current.value}` }) });
      descRef.current.value = description;
      toast.success("Description written. You can edit it");
    } catch (err) {
      toast.error(err.message);
    }
    setWriting(false);
  }

  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const values = Object.fromEntries([...form].filter(([k]) => k !== "photo"));
    setBusy(true);
    try {
      if (form.get("photo")?.size) values.image = await uploadImage(form.get("photo"));
      await apiFetch(batch ? `/api/batches/${batch._id}` : "/api/batches", { method: batch ? "PATCH" : "POST", body: JSON.stringify(values) });
      toast.success(batch ? "Batch updated" : "Batch created");
      router.push("/dashboard/operator/my-batches");
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  }

  const input = (name, label, props = {}) => (
    <label className="form-control">
      <span className="label-text mb-1">{label}</span>
      <input name={name} defaultValue={batch?.[name] ?? ""} required className="input input-bordered bg-white" {...props} />
    </label>
  );

  return (
    <form ref={formRef} onSubmit={submit} className="grid max-w-3xl gap-4 rounded-box border border-base-300 bg-white p-6 md:grid-cols-2">
      {operator && <p className="text-sm opacity-70 md:col-span-2">{operator.farmName} · {operator.name} · {operator.email}</p>}
      {!batch && (
        <select name="cropId" required aria-label="Crop" className="select select-bordered bg-white md:col-span-2">
          <option value="">Choose a crop</option>
          {crops?.filter((c) => c.isActive).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      )}
      <div className="md:col-span-2">{input("title", "Title")}</div>
      <label className="form-control md:col-span-2">
        <span className="label-text mb-1 flex items-center justify-between">
          Description
          <button type="button" disabled={writing} onClick={writeWithAi} className="btn btn-xs btn-secondary">{writing ? "Writing..." : "Write with AI"}</button>
        </span>
        <textarea ref={descRef} name="description" defaultValue={batch?.description} required placeholder="Add a few keywords (quality, packing), then click Write with AI" className="textarea textarea-bordered bg-white" />
      </label>
      <select name="district" defaultValue={batch?.district || ""} required aria-label="District" className="select select-bordered bg-white">
        <option value="">District</option>
        {districts.map((d) => <option key={d}>{d}</option>)}
      </select>
      <label className="form-control">
        <input name="harvestDate" type="date" defaultValue={batch?.harvestDate?.slice(0, 10)} required aria-label="Harvest date" className="input input-bordered bg-white" />
      </label>
      {numbers.map(([name, label]) => <div key={name}>{input(name, label, { type: "number", min: 1, step: "any" })}</div>)}
      <label className="form-control md:col-span-2">
        <span className="label-text mb-1">Image (optional)</span>
        <input name="photo" type="file" accept="image/*" className="file-input file-input-bordered bg-white" />
      </label>
      <button disabled={busy} className="btn btn-primary md:col-span-2">{busy ? "Saving" : batch ? "Save changes" : "Create batch"}</button>
    </form>
  );
}
