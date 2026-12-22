// Confirmed, Dispatched, Delivered as 1-2-3
const order = ["confirmed", "dispatched", "delivered"];

export default function OrderSteps({ status }) {
  const at = order.indexOf(status);
  return (
    <div className="flex items-center gap-2">
      {order.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <span aria-label={s} className={`grid h-6 w-6 place-items-center rounded-full text-xs ${i <= at ? "bg-primary text-white" : "border border-base-300 bg-white"}`}>{i + 1}</span>
          {i < 2 && <span className={`h-px w-5 ${i < at ? "bg-primary" : "bg-base-300"}`} />}
        </div>
      ))}
      <span className="ml-2 text-xs font-semibold capitalize">{status}</span>
    </div>
  );
}
