"use client";
import Link from "next/link";
import { ShoppingBag, Truck, Scale, Wallet } from "lucide-react";
import { Card, Donut, MonthlyBar } from "@/components/Charts";
import CountUp from "@/components/CountUp";
import OrderSteps from "@/components/OrderSteps";
import StatusBreakdown from "@/components/StatusBreakdown";
import { PageHeader, StatCard } from "@/components/dashboard/ui";
import { formatDate } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function UserOverview() {
  const { data: orders, error } = useApi("/api/orders/my");
  const { data: spending } = useApi("/api/payment/summary");
  if (error) return <p className="text-error">{error}</p>;
  if (!orders) return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[1, 2, 3, 4].map((i) => <StatCard key={i} loading label="" value="" />)}</div>;

  const bought = orders.filter((o) => ["confirmed", "dispatched", "delivered"].includes(o.status));
  const active = orders.filter((o) => ["confirmed", "dispatched"].includes(o.status));
  const next = active.filter((o) => new Date(o.harvestDate) > new Date()).sort((a, b) => new Date(a.harvestDate) - new Date(b.harvestDate))[0];
  const daysToGo = next && Math.ceil((new Date(next.harvestDate) - new Date()) / 86400000);
  const refunds = orders.filter((o) => o.paymentStatus === "refund_pending").length;
  const crops = Object.entries(bought.filter((o) => o.paymentStatus === "paid").reduce((m, o) => ({ ...m, [o.cropName]: (m[o.cropName] || 0) + o.quantityKg }), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const statuses = ["confirmed", "dispatched", "delivered", "cancelled", "failed"].map((status) => ({ status, count: orders.filter((o) => o.status === status).length }));
  const stats = [
    ["Total orders", orders.length, ""], ["Active orders", active.length, ""],
    ["Total kg purchased", bought.reduce((n, o) => n + o.quantityKg, 0), " kg"],
    ["Total spent", orders.filter((o) => o.paymentStatus === "paid").reduce((n, o) => n + o.totalAmount, 0), ""],
  ];
  return (
    <>
      <PageHeader title="Your harvest orders" subtitle="Track pre-orders, payments and the next harvest coming to you." actions={<Link href="/batches" className="btn btn-secondary btn-sm">Browse harvests</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, unit], i) => {
          const Icon = [ShoppingBag, Truck, Scale, Wallet][i];
          return <StatCard key={label} label={label} tone={["primary", "info", "warning", "success"][i]} icon={<Icon size={26} />} value={<>{i === 3 && "৳"}<CountUp to={value} />{unit}</>} />;
        })}
      </div>
      {next && (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-base-300 bg-white p-6 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-primary">Next harvest</p>
            <p className="font-display text-xl font-bold">{next.batchTitle}</p>
            <p className="opacity-70">{next.quantityKg} kg from {next.farmName}, harvest on {formatDate(next.harvestDate)}</p>
          </div>
          <div className="rounded-2xl bg-secondary/20 px-5 py-3 text-center"><p className="font-display text-3xl font-bold">{daysToGo}</p><p className="text-sm">days to go</p></div>
        </div>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Monthly spending" note="Paid pre-orders over the last 8 months">{spending ? <MonthlyBar data={spending.monthly} /> : <div className="skeleton h-64" />}</Card>
        <Card title="Spending by category" note="Hover or tap a slice to see the amount">{spending ? <Donut data={spending.byCategory} centerLabel="total spent" /> : <div className="skeleton h-52" />}</Card>
        <Card title="Orders by status" note={`${orders.length} orders in total`}><StatusBreakdown counts={statuses} /></Card>
        <Card title="On the way to you" action={<Link href="/dashboard/user/orders" className="link text-sm">All orders</Link>}>
          {active.length === 0 ? <p className="opacity-70">No active orders.</p> : (
            <ul className="flex flex-col divide-y divide-base-300">
              {active.slice(0, 4).map((o) => <li key={o._id} className="py-3"><p className="font-semibold">{o.batchTitle}</p><p className="mb-2 text-sm opacity-70">{o.quantityKg} kg, harvest {formatDate(o.harvestDate)}</p><OrderSteps status={o.status} /></li>)}
            </ul>
          )}
        </Card>
        <Card title="Most bought crops" note="By kg, paid orders">
          {crops.length === 0 ? <p className="opacity-70">No paid orders yet.</p> : (
            <ul className="flex flex-col gap-3">
              {crops.map(([name, kg]) => <li key={name}><p className="mb-1 flex justify-between"><span>{name}</span><b>{kg} kg</b></p><div className="h-2 overflow-hidden rounded-full bg-base-200"><div className="h-full bg-secondary" style={{ width: `${(kg / crops[0][1]) * 100}%` }} /></div></li>)}
            </ul>
          )}
        </Card>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-accent p-6 text-white">
        <div><p className="font-display text-xl font-bold">Not sure what to pre-order next?</p><p className="opacity-80">Tell the AI Harvest Assistant your kg and budget. It suggests open batches that fit.</p></div>
        <Link href="/assistant" className="btn btn-secondary">Ask the AI Assistant</Link>
      </div>
      {refunds > 0 && <p className="mt-4 rounded-box bg-error/10 p-4 text-error">You have {refunds} order(s) with a pending refund because the farmer cancelled the batch or the batch sold out.</p>}
    </>
  );
}
