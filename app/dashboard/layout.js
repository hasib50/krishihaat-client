"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, ShoppingBag, CreditCard, User, PanelLeftClose, PanelLeftOpen, Menu, X, LogOut, Globe, PlusSquare, Sprout, Leaf, Users, LayoutGrid, Receipt } from "lucide-react";
import { toast } from "sonner";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";
import { authClient } from "@/lib/auth-client";

const profile = { href: "/dashboard/profile", label: "Profile", Icon: User };
const menus = {
  user: [
    { href: "/dashboard/user", label: "Overview", Icon: Home },
    { href: "/dashboard/user/orders", label: "My orders", Icon: ShoppingBag },
    { href: "/dashboard/user/payments", label: "Payment history", Icon: CreditCard },
    profile,
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", Icon: Home },
    { href: "/dashboard/operator/add-batch", label: "Add a batch", Icon: PlusSquare },
    { href: "/dashboard/operator/my-batches", label: "My batches", Icon: Sprout },
    profile,
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: Home },
    { href: "/dashboard/admin/crops", label: "Manage crops", Icon: Leaf },
    { href: "/dashboard/admin/users", label: "Manage users", Icon: Users },
    { href: "/dashboard/admin/batches", label: "All batches", Icon: LayoutGrid },
    { href: "/dashboard/admin/transactions", label: "Transactions", Icon: Receipt },
    profile,
  ],
};
const overviews = ["/dashboard/user", "/dashboard/operator", "/dashboard/admin"];

function Avatar({ user, size = "h-10 w-10" }) {
  return user.image
    ? <img src={user.image} alt="" className={`${size} rounded-full object-cover`} />
    : <span className={`${size} grid shrink-0 place-items-center rounded-full bg-secondary font-bold text-accent`}>{user.name[0]}</span>;
}

function Sidebar({ user, collapsed, onNavigate }) {
  const path = usePathname();
  const router = useRouter();
  const role = user.role;
  const active = (href) => path === href || (!overviews.includes(href) && path.startsWith(`${href}/`));
  const row = "flex items-center gap-3 rounded-xl px-4 py-3 transition";
  return (
    <div className="flex h-full flex-col bg-accent text-white">
      <div className={`py-6 ${collapsed ? "flex justify-center" : "px-5"}`}><Logo light collapsed={collapsed} /></div>
      {!collapsed && (
        <div className="mx-4 mb-4 rounded-2xl bg-white/10 p-4">
          <div className="flex items-center gap-3"><Avatar user={user} size="h-12 w-12" /><div className="min-w-0"><p className="truncate font-semibold">{user.name}</p><p className="truncate text-xs text-white/60">{user.email}</p></div></div>
          <span className="badge badge-secondary mt-3 capitalize">{role}</span>
        </div>
      )}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3" aria-label="Dashboard">
        {menus[role].map(({ href, label, Icon }) => (
          <Link key={href} href={href} onClick={onNavigate} title={label} aria-current={active(href) ? "page" : undefined}
            className={`${row} ${collapsed ? "justify-center" : ""} ${active(href) ? "bg-secondary font-semibold text-accent shadow-md" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
            <Icon size={20} className="shrink-0" />{!collapsed && label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col gap-1 border-t border-white/10 p-3">
        <Link href="/" className={`${row} text-white/75 hover:bg-white/10 ${collapsed ? "justify-center" : ""}`}><Globe size={20} />{!collapsed && "Back to site"}</Link>
        <button className={`${row} text-left text-red-300 hover:bg-red-500/15 ${collapsed ? "justify-center" : ""}`} onClick={async () => {
          await authClient.signOut();
          toast.success("Logged out");
          router.replace("/login");
        }}><LogOut size={20} />{!collapsed && "Logout"}</button>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  const { data, isPending } = authClient.useSession();
  const path = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const role = data?.user.role;
  const area = path.split("/")[2];
  const wrongArea = role && menus[area] && area !== role;

  useEffect(() => {
    if (!isPending && !data) router.replace(`/login?next=${path}`);
    if (wrongArea) router.replace(`/dashboard/${role}`);
  }, [isPending, data, wrongArea, role, path, router]);

  if (isPending || !data || wrongArea) return <div className="skeleton h-screen w-full rounded-none" />;
  const title = menus[role].find((m) => m.href === path)?.label || menus[role].find((m) => path.startsWith(m.href) && !overviews.includes(m.href))?.label || "Dashboard";

  return (
    <div className="flex min-h-screen bg-base-100">
      <aside className={`sticky top-0 hidden h-screen shrink-0 transition-all md:block ${collapsed ? "w-24" : "w-72"}`}><Sidebar user={data.user} collapsed={collapsed} /></aside>
      {drawer && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button className="absolute inset-0 bg-black/50" aria-label="Close menu" onClick={() => setDrawer(false)} />
          <div className="absolute left-0 top-0 h-full w-72"><Sidebar user={data.user} onNavigate={() => setDrawer(false)} /></div>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-base-300 bg-white/85 px-5 backdrop-blur">
          <div className="flex items-center gap-3">
            <button className="btn btn-ghost btn-circle md:hidden" onClick={() => setDrawer(!drawer)} aria-label="Open menu">{drawer ? <X /> : <Menu />}</button>
            <button className="btn btn-ghost btn-circle hidden md:flex" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar">{collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}</button>
            <p className="font-display text-xl font-bold">{title}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="btn btn-ghost btn-sm hidden sm:flex">View site</Link>
            <ThemeToggle />
            <div className="hidden text-right sm:block"><p className="font-semibold leading-tight">{data.user.name}</p><span className="badge badge-secondary badge-sm capitalize">{role}</span></div>
            <Link href="/dashboard/profile" aria-label="Edit profile" className="rounded-full ring-primary transition hover:ring-2"><Avatar user={data.user} /></Link>
          </div>
        </header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
