"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const { data } = authClient.useSession();
  const router = useRouter();
  useEffect(() => { if (data) router.replace(`/dashboard/${data.user.role}`); }, [data, router]);
  return null;
}
