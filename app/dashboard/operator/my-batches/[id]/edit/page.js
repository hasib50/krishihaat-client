"use client";
import { use } from "react";
import BatchForm from "@/components/BatchForm";
import { useApi } from "@/lib/useApi";

export default function EditBatch({ params }) {
  const { id } = use(params);
  const { data: batch, error } = useApi(`/api/batches/${id}`);
  if (error) return <p className="text-error">{error}</p>;
  if (!batch) return <div className="skeleton h-96 rounded-box" />;
  return (
    <>
      <h1 className="heading mb-6">Edit batch</h1>
      {batch.status === "open" ? <BatchForm batch={batch} /> : <p>Only open batches can be edited.</p>}
    </>
  );
}
