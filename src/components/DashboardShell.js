"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCurrentUser } from "../lib/useUser";
import { signOut } from "../lib/auth-client";
import { useTheme } from "./Providers";
import { Avatar, Badge, Spinner } from "./ui";

const NAV = {
  user: [["Overview", "/dashboard"], ["My Orders", "/dashboard/orders"], ["Profile Settings", "/dashboard/profile"]],
  vendor: [["Overview", "/dashboard"], ["My Products", "/dashboard/products"], ["Add Product", "/dashboard/add-product"], ["Incoming Orders", "/dashboard/incoming-orders"], ["Premium Status", "/dashboard/premium"], ["Profile Settings", "/dashboard/profile"]],
  admin: [["Overview", "/dashboard"], ["All Users", "/dashboard/users"], ["All Vendors", "/dashboard/vendors"], ["All Customers", "/dashboard/customers"], ["Product Approvals", "/dashboard/approvals"], ["All Products", "/dashboard/all-products"], ["All Orders", "/dashboard/all-orders"], ["Payment Records", "/dashboard/payments"], ["Settings", "/dashboard/settings"]],
};

export default function DashboardShell({ children }) {
  const { user, loading } = useCurrentUser();
  const [open, setOpen] = useState(false);
  const pathname = usePathname(); const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  useEffect(() => { if (!loading && !user) router.replace("/login"); }, [loading, user, router]);
  if (loading || !user) return <div className="mx-auto max-w-4xl px-4 py-16"><Spinner label="Loading your dashboard…" /></div>;
  const role = user.role || "user";
  const links = NAV[role] || NAV.user;
  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
        <Avatar user={user} size="h-11 w-11" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-xs text-zinc-500">{user.email}</p>
          <div className="mt-1 flex gap-1"><Badge>{role}</Badge>{role === "vendor" && <Badge>{user.premium ? "premium" : "free"}</Badge>}</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} className={`block rounded-xl px-3 py-2.5 text-sm font-medium ${pathname === href ? "bg-red-600 text-white shadow" : "hover:bg-zinc-100 hover:text-red-600 dark:hover:bg-zinc-800 dark:hover:text-red-400"}`}>{label}</Link>
        ))}
      </nav>
      <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
        <Link href="/" className="block rounded-xl px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">← Back to store</Link>
        <button onClick={async () => { await signOut(); router.push("/"); }} className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-zinc-100 dark:hover:bg-zinc-800">Logout</button>
      </div>
    </div>
  );
  return (
    <div className="mx-auto flex max-w-[1400px] lg:gap-6 lg:px-4 lg:py-6">
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm lg:block dark:border-zinc-800 dark:bg-zinc-900">{sidebar}</aside>
      {open && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} /><aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl dark:bg-zinc-900">{sidebar}</aside></div>}
      <section className="min-w-0 flex-1 px-4 py-6 lg:px-0 lg:py-0">
        <div className="mb-5 flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="rounded-xl border border-zinc-300 px-3 py-2 lg:hidden dark:border-zinc-700" aria-label="Open menu">Menu</button>
          <div><h1 className="font-display text-2xl font-extrabold capitalize">{role} Dashboard</h1><p className="text-sm text-zinc-500">Welcome back, {user.name}{role === "vendor" && user.premium ? " · Premium active" : ""}</p></div>
          <button onClick={toggleTheme} className="ml-auto rounded-full border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700">{theme === "dark" ? "Light" : "Dark"}</button>
        </div>
        {children}
      </section>
    </div>
  );
}
