import Link from "next/link";

export default function Pagination({ page, totalPages, params }) {
  if (totalPages < 2) return null;
  const href = (n) => `/batches?${new URLSearchParams({ ...params, page: n })}`;
  return (
    <nav aria-label="Pagination" className="join mt-10 flex justify-center">
      {page > 1 ? <Link href={href(page - 1)} className="btn join-item">Previous</Link> : <span className="btn btn-disabled join-item">Previous</span>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <Link key={n} href={href(n)} className={`btn join-item ${n === page ? "btn-primary" : ""}`}>{n}</Link>
      ))}
      {page < totalPages ? <Link href={href(page + 1)} className="btn join-item">Next</Link> : <span className="btn btn-disabled join-item">Next</span>}
    </nav>
  );
}
