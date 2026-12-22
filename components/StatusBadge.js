// One colour per status, used in every dashboard
const colors = {
  pending: "badge-warning", confirmed: "badge-secondary", dispatched: "badge-info", delivered: "badge-success",
  failed: "badge-neutral", cancelled: "badge-error", unpaid: "badge-warning", paid: "badge-success",
  refund_pending: "badge-error", VALID: "badge-success", FAILED: "badge-error", CANCELLED: "badge-neutral", open: "badge-success",
  verified: "badge-success", unverified: "badge-warning",
};
export default function StatusBadge({ status }) {
  return <span className={`badge ${colors[status] || ""} whitespace-nowrap capitalize`}>{status.replace("_", " ")}</span>;
}
