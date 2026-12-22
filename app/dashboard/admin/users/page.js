"use client";
import Thumb from "@/components/Thumb";
import { useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/apiFetch";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function ManageUsers() {
  const [version, setVersion] = useState(0);
  const { data: users, error } = useApi(`/api/admin/users?v=${version}`);
  const [role, setRole] = useState("all");
  if (error) return <p className="text-error">{error}</p>;

  async function toggle(u) {
    try {
      await apiFetch(`/api/admin/users/${u._id}/verify`, { method: "PATCH", body: JSON.stringify({ isVerified: !u.isVerified }) });
      toast.success(u.isVerified ? "Operator unverified" : "Operator verified");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err.message);
    }
  }
  return (
    <>
      <h1 className="heading mb-4">Manage users</h1>
      <div className="mb-6 flex gap-2">{["all", "user", "operator", "admin"].map((r) => <button key={r} onClick={() => setRole(r)} className={`btn btn-sm capitalize ${role === r ? "btn-primary" : ""}`}>{r}</button>)}</div>
      {!users ? <div className="skeleton h-64 rounded-box" /> : (
        <ul className="flex flex-col gap-3">
          {users.filter((u) => role === "all" || u.role === role).map((u) => (
            <li key={u._id} className="grid items-center gap-3 rounded-box border border-base-300 bg-white p-5 transition hover:border-primary/40 hover:shadow-md md:grid-cols-[2fr_1fr_1fr_1fr_auto]">
              <div className="flex items-center gap-3"><Thumb src={u.image} name={u.name} round /><div><p className="font-semibold">{u.name}</p><p className="text-sm opacity-70">{u.email}</p></div></div>
              <span className="badge badge-secondary capitalize">{u.role}</span>
              <p>{u.district || "-"}</p><p className="text-sm">{formatDate(u.createdAt)}</p>
              {u.role === "operator" ? <div className="flex items-center gap-2"><StatusBadge status={u.isVerified ? "verified" : "unverified"} /><button className="btn btn-sm" onClick={() => toggle(u)}>{u.isVerified ? "Unverify" : "Verify"}</button></div> : <span />}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
