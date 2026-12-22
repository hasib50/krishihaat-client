import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <p className="text-8xl">🌱</p>
      <h1 className="heading my-6">Nothing is growing on this page</h1>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
