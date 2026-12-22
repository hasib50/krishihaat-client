"use client";
import { Bar, BarChart, Cell, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const colors = ["#3F7D36", "#E2A614", "#2380B5", "#8E5BB0", "#B3612F", "#C0392B"];
const taka = (v) => `৳${Number(v).toLocaleString("en-US")}`;

export function Card({ title, note, action, children }) {
  return (
    <section className="rounded-2xl border border-base-300 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div><h2 className="font-display text-xl font-bold">{title}</h2>{note && <p className="text-sm opacity-70">{note}</p>}</div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

// The current month (last bar) is yellow
export function MonthlyBar({ data }) {
  return (
    <div className="h-64">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid vertical={false} stroke="#D8DFCB" />
          <XAxis dataKey="month" /><YAxis tickFormatter={(v) => (v >= 1000 ? `৳${v / 1000}k` : `৳${v}`)} width={60} />
          <Tooltip formatter={(v) => taka(v)} cursor={{ fill: "#F4F6EE" }} />
          <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
            {data.map((d, i) => <Cell key={d.month + i} fill={i === data.length - 1 ? "#E2A614" : "#3F7D36"} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Donut({ data, centerLabel }) {
  const total = data.reduce((n, d) => n + d.amount, 0);
  if (!total) return <p className="py-10 text-center opacity-70">No paid orders yet.</p>;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative h-52 w-52">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="amount" nameKey="name" innerRadius={62} outerRadius={90} paddingAngle={2}>
              {data.map((d, i) => <Cell key={d.name} fill={colors[i % colors.length]} />)}
            </Pie>
            <Tooltip formatter={(v) => taka(v)} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div><p className="font-display text-xl font-bold">{taka(total)}</p><p className="text-xs opacity-70">{centerLabel}</p></div>
        </div>
      </div>
      <ul className="flex flex-1 flex-col gap-2">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full" style={{ background: colors[i % colors.length] }} />{d.name}</span>
            <span><b>{taka(d.amount)}</b> <span className="text-sm opacity-60">{Math.round((d.amount / total) * 100)}%</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
