"use client";
import Link from "next/link";
import { ChevronDown, LayoutDashboard, LogOut, User } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function UserMenu() {
  const { data, isPending } = authClient.useSession();
  if (isPending) return <span className="skeleton h-10 w-24" />;
  if (!data) return (
    <div className="hidden gap-2 lg:flex">
      <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
      <Link href="/register" className="btn btn-secondary btn-sm">Register</Link>
    </div>
  );
  const { name, role, image, email } = data.user;
  const item = "flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-base-200";
  return (
    <div className="dropdown dropdown-end">
      <button className="flex items-center gap-1 rounded-full p-1 hover:bg-base-200" aria-label="Account menu">
        {image ? <img src={image} alt="" className="h-10 w-10 rounded-full object-cover" /> : <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-bold text-white">{name[0]}</span>}
        <ChevronDown size={16} className="opacity-60" />
      </button>
      <div tabIndex={0} className="dropdown-content z-40 mt-2 w-64 rounded-2xl border border-base-300 bg-white p-3 shadow-xl">
        <div className="border-b border-base-300 px-3 pb-3">
          <p className="font-semibold">{name}</p>
          <p className="truncate text-sm opacity-60">{email}</p>
          <span className="badge badge-secondary mt-2 capitalize">{role}</span>
        </div>
        <div className="mt-2 flex flex-col">
          <Link href="/dashboard" className={item}><LayoutDashboard size={18} />Dashboard</Link>
          <Link href="/dashboard/profile" className={item}><User size={18} />Profile</Link>
          <button className={`${item} text-left text-error`} onClick={async () => {
            const { error } = await authClient.signOut();
            if (error) return toast.error("Logout failed");
            toast.success("Logged out");
          }}><LogOut size={18} />Logout</button>
        </div>
      </div>
    </div>
  );
}
