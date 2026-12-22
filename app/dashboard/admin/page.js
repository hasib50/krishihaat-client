"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, MonthlyBar } from "@/components/Charts";
import StatusBreakdown from "@/components/StatusBreakdown";
import CountUp from "@/components/CountUp";
import Link from "next/link";
import { Users, Tractor, Layers, Wallet } from "lucide-react";
import { PageHeader, StatCard } from "@/components/dashboard/ui";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function AdminOverview() {
  const { data: s, error } = useApi("/api/admin/stats");
  if (error) return <p className="text-error">{error}</p>;
  if (!s) return <div className="skeleton h-96 rounded-box" />;
  const cards = [["Total users", s.totalUsers, `${s.totalOperators} operators`], ["Total operators", s.totalOperators, `${s.waitingOperators} waiting for verification`], ["Total batches", s.totalBatches, ""], ["Total revenue", s.revenue, "All valid payments"]];
  return (
    <>
      <PageHeader title="Platform analytics" subtitle="Built from aggregation pipelines over users, batches and payments." actions={<Link href="/dashboard/admin/users" className="btn btn-secondary btn-sm">Verify operators</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, note], i) => {
          const Icon = [Users, Tractor, Layers, Wallet][i];
          return <StatCard key={label} label={label} hint={note} tone={["primary", "info", "warning", "success"][i]} icon={<Icon size={26} />} value={<>{i === 3 && "৳"}<CountUp to={value} /></>} />;
        })}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl border border-base-300 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold">Revenue by crop category</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer>
              <BarChart data={s.byCategory}>
                <CartesianGrid vertical={false} stroke="#D8DFCB" />
                <XAxis dataKey="category" /><YAxis tickFormatter={(v) => `৳${v / 1000}k`} />
                <Tooltip formatter={(v) => `৳${v}`} cursor={{ fill: "#F4F6EE" }} />
                <Bar dataKey="revenue" fill="#2F5D2C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-2xl border border-base-300 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold">Top farmer groups</h2>
          <ol className="mt-4 flex flex-col gap-3">
            {s.topGroups.map((g, i) => <li key={g.farmName} className="flex items-center justify-between gap-3"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-secondary/30 font-display font-bold">{i + 1}</span>{g.farmName}</span><b>৳{g.revenue.toLocaleString("en-US")}</b></li>)}
          </ol>
        </section>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card title="Monthly revenue" note="Sum of valid payments by month"><MonthlyBar data={s.monthly} /></Card>
        <div className="flex flex-col gap-6">
          <Card title="Orders by status"><StatusBreakdown counts={s.ordersByStatus} /></Card>
          <Card title="Batches by status"><StatusBreakdown counts={s.batchesByStatus} /></Card>
        </div>
      </div>
      <div className="mt-6"><Card title="Recent transactions" action={<Link href="/dashboard/admin/transactions" className="link text-sm">View all</Link>}>
        {s.recent.length === 0 ? <p className="opacity-70">No payments yet.</p> : (
          <ul className="flex flex-col divide-y divide-base-300">
            {s.recent.map((p) => (
              <li key={p._id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div><p className="font-semibold">{p.cropName}</p><p className="text-sm opacity-70">{p.buyerEmail} · {formatDate(p.createdAt)}</p></div>
                <div className="flex items-center gap-3"><b>৳{p.amount}</b><StatusBadge status={p.status} /></div>
              </li>
            ))}
          </ul>
        )}
      </Card></div>
    </>
  );
}
