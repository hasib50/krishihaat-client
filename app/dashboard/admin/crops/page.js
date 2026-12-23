"use client";
import { art } from "@/lib/art";
import Thumb from "@/components/Thumb";
import { useState } from "react";
import { toast } from "sonner";
import ConfirmModal from "@/components/ConfirmModal";
import Empty from "@/components/Empty";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/apiFetch";
import { categories } from "@/lib/districts";
import { uploadImage } from "@/lib/uploadImage";
import { useApi } from "@/lib/useApi";

export default function ManageCrops() {
  const [version, setVersion] = useState(0);
  const { data: crops, error } = useApi(`/api/crops?v=${version}`);
  const [form, setForm] = useState(null); // null = closed, {} = add, crop = edit
  const [removing, setRemoving] = useState(null);

  async function run(request, message) {
    try {
      await request();
      toast.success(message);
      setVersion((v) => v + 1);
      setForm(null);
    } catch (err) {
      toast.error(err.message);
    }
    setRemoving(null);
  }

  async function save(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const values = Object.fromEntries([...data].filter(([k]) => k !== "photo"));
    await run(async () => {
      if (data.get("photo")?.size) values.image = await uploadImage(data.get("photo"));
      await apiFetch(form._id ? `/api/crops/${form._id}` : "/api/crops", { method: form._id ? "PATCH" : "POST", body: JSON.stringify(values) });
    }, form._id ? "Crop updated" : "Crop added");
  }

  const input = (name, label) => <input name={name} defaultValue={form[name] || ""} placeholder={label} aria-label={label} required={name === "name"} className="input input-bordered bg-white" />;
  if (error) return <p className="text-error">{error}</p>;
  return (
    <>
      <div className="mb-6 flex items-center justify-between"><h1 className="heading">Manage crops</h1><button className="btn btn-secondary" onClick={() => setForm({})}>Add a crop</button></div>
      {!crops ? <div className="skeleton h-64 rounded-box" /> : crops.length === 0 ? <Empty text="No crops yet." /> : (
        <ul className="flex flex-col gap-3">
          {crops.map((c) => (
            <li key={c._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md md:grid-cols-[2fr_1fr_1fr_auto_auto]">
              <div className="flex items-center gap-3"><Thumb src={c.image || art(c.category, c.name)} name={c.name} /><p className="font-semibold">{c.name}</p><p>{c.category}</p><p className="text-sm">{c.season}</p></div>
              <StatusBadge status={c.isActive ? "open" : "cancelled"} />
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-sm" onClick={() => setForm(c)}>Edit</button>
                <button className="btn btn-sm" onClick={() => run(() => apiFetch(`/api/crops/${c._id}`, { method: "PATCH", body: JSON.stringify({ isActive: !c.isActive }) }), "Crop updated")}>{c.isActive ? "Deactivate" : "Activate"}</button>
                <button className="btn btn-sm btn-ghost text-error" onClick={() => setRemoving(c)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {form && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <form onSubmit={save} className="modal-box flex flex-col gap-3">
            <h3 className="font-display text-xl font-bold">{form._id ? "Edit crop" : "Add a crop"}</h3>
            {input("name", "Crop name")}
            <select name="category" defaultValue={form.category || categories[0]} aria-label="Category" className="select select-bordered bg-white">{categories.map((c) => <option key={c}>{c}</option>)}</select>
            {input("season", "Season, e.g. May to July")}{input("description", "Short description")}
            <input name="photo" type="file" accept="image/*" aria-label="Image" className="file-input file-input-bordered bg-white" />
            <div className="modal-action"><button type="button" className="btn" onClick={() => setForm(null)}>Close</button><button className="btn btn-primary">Save</button></div>
          </form>
        </div>
      )}
      {removing && <ConfirmModal title={`Delete ${removing.name}?`} text="A crop used by a batch cannot be deleted. Deactivate it instead." confirmLabel="Delete" onClose={() => setRemoving(null)} onConfirm={() => run(() => apiFetch(`/api/crops/${removing._id}`, { method: "DELETE" }), "Crop deleted")} />}
    </>
  );
}
