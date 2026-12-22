"use client";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { districts } from "@/lib/districts";

export default function Profile() {
  const { data } = authClient.useSession();
  const [busy, setBusy] = useState(false);
  if (!data) return null;
  const user = data.user;

  async function uploadPhoto(file) {
    const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
    if (!file) return user.image;
    if (!key) throw new Error("ImgBB key is missing in .env.local");
    const body = new FormData();
    body.append("image", file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
    const json = await res.json();
    if (!json.success) throw new Error("Photo upload failed");
    return json.data.url;
  }

  async function save(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    setBusy(true);
    try {
      const image = await uploadPhoto(form.get("photo")?.size ? form.get("photo") : null);
      const values = Object.fromEntries([...form].filter(([k]) => !["photo", "email"].includes(k)));
      const { error } = await authClient.updateUser({ ...values, image });
      if (error) throw new Error(error.message);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  }

  const field = (name, label, props = {}) => (
    <label className="form-control">
      <span className="label-text mb-1">{label}</span>
      <input name={name} defaultValue={user[name] || ""} className="input input-bordered bg-white" {...props} />
    </label>
  );

  return (
    <div className="max-w-xl">
      <h1 className="heading mb-6">Profile</h1>
      <form onSubmit={save} className="flex flex-col gap-3 rounded-box border border-base-300 bg-white p-6">
        {field("name", "Full name", { required: true })}
        {field("email", "Email (cannot be changed)", { readOnly: true, className: "input input-bordered bg-base-200" })}
        <p className="text-sm">Role: <span className="badge badge-secondary capitalize">{user.role}</span></p>
        {field("phone", "Phone")}
        <label className="form-control">
          <span className="label-text mb-1">District</span>
          <select name="district" defaultValue={user.district || ""} className="select select-bordered bg-white">
            <option value="">Select district</option>
            {districts.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        {field("address", "Address")}
        {user.role === "operator" && field("farmName", "Farm / group name", { required: true })}
        <label className="form-control">
          <span className="label-text mb-1">Photo</span>
          <input name="photo" type="file" accept="image/*" className="file-input file-input-bordered bg-white" />
        </label>
        <button disabled={busy} className="btn btn-primary mt-2">{busy ? "Saving" : "Save changes"}</button>
      </form>
    </div>
  );
}
