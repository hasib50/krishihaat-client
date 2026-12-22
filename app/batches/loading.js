export default function Loading() {
  return (
    <div className="wrap grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton h-96 rounded-box" />)}
    </div>
  );
}
