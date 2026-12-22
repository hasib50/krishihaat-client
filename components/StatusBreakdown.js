const hex = { pending: "#D99A0B", confirmed: "#E2A614", dispatched: "#2380B5", delivered: "#3F7D36", cancelled: "#B3261E", failed: "#8A9487", open: "#E2A614" };

// One stacked bar plus a count for each status
export default function StatusBreakdown({ counts }) {
  const shown = counts.filter((c) => c.count);
  const total = shown.reduce((n, c) => n + c.count, 0);
  if (!total) return <p className="opacity-70">Nothing to show yet.</p>;
  return (
    <>
      <div className="flex h-3 overflow-hidden rounded-full bg-base-200">
        {shown.map((c) => <div key={c.status} style={{ width: `${(c.count / total) * 100}%`, background: hex[c.status] }} />)}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
        {shown.map((c) => (
          <li key={c.status} className="flex items-center justify-between capitalize">
            <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-sm" style={{ background: hex[c.status] }} />{c.status}</span><b>{c.count}</b>
          </li>
        ))}
      </ul>
    </>
  );
}
