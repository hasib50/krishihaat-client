"use client";
import Link from "next/link";
import { Card, Donut, MonthlyBar } from "@/components/Charts";
import CountUp from "@/components/CountUp";
import { Layers, Sprout, Scale, Wallet } from "lucide-react";
import { PageHeader, StatCard } from "@/components/dashboard/ui";
import VerifyBanner from "@/components/VerifyBanner";
import { authClient } from "@/lib/auth-client";
import { useApi } from "@/lib/useApi";

const Bar = ({ value, max }) => <div className="h-2 overflow-hidden rounded-full bg-base-200"><div className="h-full bg-secondary" style={{ width: `${max ? (value / max) * 100 : 0}%` }} /></div>;

export default function OperatorOverview() {
  const { data: session } = authClient.useSession();
  const { data: s, error } = useApi("/api/operator/stats");
  const cards = s && [["Total batches", s.totalBatches, ""], ["Open batches", s.openBatches, ""], ["Total kg sold", s.kgSold, " kg"], ["Total revenue", s.revenue, ""]];
  return (
    <>
      {session && !session.user.isVerified && <VerifyBanner />}
      <PageHeader title={`Welcome, ${session?.user.name.split(" ")[0] || ""}`} subtitle={session?.user.farmName} actions={<Link href="/dashboard/operator/add-batch" className="btn btn-secondary btn-sm">Add a batch</Link>} />
      {error && <p className="text-error">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {!cards ? [1, 2, 3, 4].map((i) => <StatCard key={i} loading label="" value="" />) : cards.map(([label, value, unit], i) => {
          const Icon = [Layers, Sprout, Scale, Wallet][i];
          return <StatCard key={label} label={label} tone={["primary", "success", "warning", "info"][i]} icon={<Icon size={26} />} value={<>{i === 3 && "৳"}<CountUp to={value} />{unit}</>} />;
        })}
      </div>
      {s && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card title="Monthly revenue" note="Paid orders on your batches, last 8 months"><MonthlyBar data={s.monthly} /></Card>
          <Card title="Revenue by crop" note="Share of each crop in your revenue"><Donut data={s.byCrop} centerLabel="from paid orders" /></Card>
          <Card title="Kg sold per batch" note="Top batches by booked kg">
            <ul className="flex flex-col gap-4">
              {s.topBatches.length === 0 && <li className="opacity-70">No batches yet.</li>}
              {s.topBatches.map((b) => <li key={b.id}><p className="mb-1 flex justify-between"><span>{b.title}</span><b>{b.sold} kg</b></p><Bar value={b.sold} max={s.topBatches[0].sold} /></li>)}
            </ul>
          </Card>
          <Card title="Open batches" note="How much of each batch is booked" action={<Link href="/dashboard/operator/add-batch" className="btn btn-secondary btn-sm">Add a batch</Link>}>
            {s.openList.length === 0 && <p className="opacity-70">No open batches yet.</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              {s.openList.map((b) => (
                <div key={b.id} className="rounded-box bg-base-200 p-4">
                  <p className="mb-2 flex items-start justify-between gap-2 font-semibold">{b.title}{b.sold >= b.totalKg && <span className="badge badge-neutral badge-sm shrink-0">Sold out</span>}</p>
                  <Bar value={b.sold} max={b.totalKg} />
                  <p className="mt-1 flex justify-between text-xs"><span>{b.sold} kg booked</span><span>{b.totalKg - b.sold} kg left</span></p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
