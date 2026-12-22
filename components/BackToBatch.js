"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BackToBatch() {
  const [href, setHref] = useState("/batches");
  useEffect(() => {
    const id = sessionStorage.getItem("lastBatch");
    if (id) setHref(`/batches/${id}`);
  }, []);
  return <Link href={href} className="btn btn-primary">Back to the batch</Link>;
}
