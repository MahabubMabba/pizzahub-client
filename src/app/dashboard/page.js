"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiGet, fmtDate, money } from "../../lib/api";
import { useCurrentUser } from "../../lib/useUser";
import { Badge, ErrorBox, Spinner } from "../../components/ui";

function Stat({ label, value }) {
  return <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"><p className="font-display text-3xl font-extrabold">{value ?? "—"}</p><p className="text-sm text-zinc-500">{label}</p></div>;
}
export default function Overview() {
  const { user } = useCurrentUser();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!user) return;
    apiGet("/api/dashboard/stats").then((d) => setStats(d.stats)).catch((e) => setError(e.message));
    const url = user.role === "admin" ? "/api/orders/admin/all?limit=5" : user.role === "vendor" ? "/api/orders/incoming?limit=5" : "/api/orders/my?limit=5";
    apiGet(url).then((d) => setRecent(d.items || [])).catch(() => {});
  }, [user]);
  if (error) return <ErrorBox message={error} />;
  if (!stats) return <Spinner />;
  const role = user?.role || "user";
  const cards = role === "admin"
    ? [["Total users", stats.totalUsers], ["Vendors", stats.totalVendors], ["Customers", stats.totalCustomers], ["Premium vendors", stats.totalPremiumVendors], ["Total products", stats.totalProducts], ["Pending approvals", stats.pendingProducts], ["Total orders", stats.totalOrders], ["Pending orders", stats.pendingOrders], ["Completed orders", stats.completedOrders]]
    : role === "vendor"
    ? [["Total products", stats.totalProducts], ["Approved", stats.approvedProducts], ["Pending", stats.pendingProducts], ["Rejected", stats.rejectedProducts], ["Total orders", stats.totalOrders], ["Pending orders", stats.pendingOrders], ["Accepted", stats.acceptedOrders], ["Cancelled", stats.cancelledOrders], ["Completed", stats.completedOrders]]
    : [["Total orders", stats.totalOrders], ["Pending", stats.pendingOrders], ["Accepted", stats.acceptedOrders], ["Completed", stats.completedOrders], ["Cancelled", stats.cancelledOrders]];
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(([l, v]) => <Stat key={l} label={l} value={v} />)}</div>
      {role === "vendor" && !user.premium && (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950">
          <p className="font-medium">You need Premium (one-time) before you can add products.</p>
          <Link href="/dashboard/premium" className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500">Upgrade to Premium</Link>
        </div>
      )}
      <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl font-bold">Recent orders</h2><Link className="text-sm font-semibold text-red-600 hover:underline" href={role === "vendor" ? "/dashboard/incoming-orders" : role === "admin" ? "/dashboard/all-orders" : "/dashboard/orders"}>View all</Link></div>
        {recent.length === 0 ? <p className="text-sm text-zinc-500">No orders yet.</p> : recent.map((o) => (
          <div key={o._id} className="flex flex-wrap items-center gap-3 border-b border-zinc-100 py-3 last:border-0 dark:border-zinc-800">
            {o.productImage ? <img src={o.productImage} alt="" className="h-10 w-10 rounded-lg object-cover" /> : <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 font-display text-[10px] font-bold text-amber-400">PIZZA</span>}
            <div className="min-w-0 flex-1"><p className="truncate font-medium">{o.productName}</p><p className="text-xs text-zinc-500">{fmtDate(o.createdAt)} · {money(o.totalAmount)}</p></div>
            <Badge>{o.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
