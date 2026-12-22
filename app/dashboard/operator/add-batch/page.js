"use client";
import BatchForm from "@/components/BatchForm";
import VerifyBanner from "@/components/VerifyBanner";
import { authClient } from "@/lib/auth-client";

export default function AddBatch() {
  const { data } = authClient.useSession();
  if (!data) return null;
  return (
    <>
      <h1 className="heading mb-6">Add a batch</h1>
      {data.user.isVerified ? <BatchForm operator={data.user} /> : <VerifyBanner />}
    </>
  );
}
