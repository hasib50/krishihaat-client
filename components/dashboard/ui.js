// Shared building blocks for every dashboard page
export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="heading">{title}</h1>
        {subtitle && <p className="mt-1 opacity-70">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const tones = { primary: "bg-primary/10 text-primary", success: "bg-success/15 text-success", warning: "bg-warning/20 text-warning", info: "bg-info/15 text-info" };

export function StatCard({ icon, label, value, hint, tone = "primary", loading }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-base-300 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tones[tone]}`}>{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold uppercase tracking-wider opacity-60">{label}</p>
        {loading ? <span className="skeleton mt-1 block h-8 w-20" /> : <p className="font-display text-3xl font-bold leading-tight">{value}</p>}
        {hint && <p className="truncate text-xs opacity-60">{hint}</p>}
      </div>
    </div>
  );
}
