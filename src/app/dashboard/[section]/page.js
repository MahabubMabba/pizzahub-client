"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiDelete, apiGet, apiPatch, apiPost, fmtDate, money } from "../../../lib/api";
import { useCurrentUser } from "../../../lib/useUser";
import { useToast } from "../../../components/Providers";
import ImageUpload from "../../../components/ImageUpload";
import { Avatar, Badge, Empty, ErrorBox, Spinner, btnGhost, btnPrimary, cardCls, inputCls } from "../../../components/ui";

const useFetch = (url) => {
  const [data, setData] = useState(null); const [error, setError] = useState("");
  const load = () => { setData(null); setError(""); apiGet(url).then(setData).catch((e) => { setError(e.message); setData({ items: [], totalPages: 1 }); }); };
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(load, [url]);
  return { data, error, reload: load };
};
const Table = ({ children }) => <div className={`overflow-x-auto ${cardCls}`}><table className="min-w-full text-sm">{children}</table></div>;
const Th = ({ children }) => <th className="px-4 py-3 text-left font-semibold text-zinc-500 dark:text-zinc-400">{children}</th>;
const Td = ({ children }) => <td className="px-4 py-3 align-middle">{children}</td>;

function OrdersTable({ url, mode }) {
  const [status, setStatus] = useState(""); const [search, setSearch] = useState(""); const [page, setPage] = useState(1);
  const q = new URLSearchParams({ page: String(page), limit: "15" });
  if (status) q.set("status", status); if (search) q.set("search", search);
  const { data, error, reload } = useFetch(`${url}?${q}`);
  const toast = useToast();
  async function act(id, next) { try { await apiPatch(`/api/orders/${id}/status`, { status: next }); toast(`Order ${next}`); reload(); } catch (e) { toast(e.message, "error"); } }
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  if (!data.items?.length) return <Empty title="No orders found" hint="Orders will appear here when customers place them." />;
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className={`${inputCls} max-w-xs`} placeholder="Search product / email…" value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} />
        <select className={`${inputCls} max-w-[180px]`} value={status} onChange={(e) => { setPage(1); setStatus(e.target.value); }}><option value="">All statuses</option><option>pending</option><option>accepted</option><option>cancelled</option><option>completed</option></select>
      </div>
      <Table><thead className="border-b dark:border-zinc-800"><tr><Th>Product</Th><Th>{mode === "customer" ? "Vendor" : "Customer"}</Th><Th>Qty</Th><Th>Total</Th><Th>Date</Th><Th>Status</Th><Th>Action</Th></tr></thead>
        <tbody>{data.items.map((o) => (
          <tr key={o._id} className="border-b last:border-0 dark:border-zinc-800">
            <Td><span className="flex items-center gap-2">{o.productImage ? <img src={o.productImage} alt="" className="h-9 w-9 rounded-lg object-cover" /> : <span className="font-display text-[10px] font-bold text-amber-500">PIZZA</span>}<span className="font-medium">{o.productName}</span></span></Td>
            <Td>{mode === "customer" ? <>{o.vendorName}<br /><span className="text-xs text-zinc-500">{o.vendorEmail}</span></> : <>{o.customerName}<br /><span className="text-xs text-zinc-500">{o.customerEmail}</span></>}{mode === "admin" && <><br /><span className="text-xs text-zinc-500">Vendor: {o.vendorName} ({o.vendorEmail})</span></>}</Td>
            <Td>{o.quantity}</Td><Td className="font-semibold">{money(o.totalAmount)}</Td><Td>{fmtDate(o.createdAt)}</Td><Td><Badge>{o.status}</Badge></Td>
            <Td><span className="flex flex-wrap gap-1">
              {mode === "customer" && ["pending", "accepted"].includes(o.status) && <button onClick={() => act(o._id, "cancelled")} className="rounded-full bg-red-100 px-3 py-1 font-medium text-red-700 dark:bg-red-900 dark:text-red-200">Cancel</button>}
              {mode === "vendor" && o.status === "pending" && <><button onClick={() => act(o._id, "accepted")} className="rounded-full bg-emerald-600 px-3 py-1 font-medium text-white">Accept</button><button onClick={() => act(o._id, "cancelled")} className="rounded-full bg-zinc-200 px-3 py-1 font-medium dark:bg-zinc-800">Cancel</button></>}
              {mode === "vendor" && o.status === "accepted" && <><button onClick={() => act(o._id, "completed")} className="rounded-full bg-emerald-600 px-3 py-1 font-medium text-white">Complete</button><button onClick={() => act(o._id, "cancelled")} className="rounded-full bg-zinc-200 px-3 py-1 font-medium dark:bg-zinc-800">Cancel</button></>}
            </span></Td>
          </tr>))}
        </tbody></Table>
      {data.totalPages > 1 && <p className="mt-3 text-center text-sm">Page {data.page} of {data.totalPages} <button className="ml-2 font-semibold text-red-600" onClick={() => setPage(Math.max(1, page - 1))}>Prev</button> <button className="font-semibold text-red-600" onClick={() => setPage(Math.min(data.totalPages, page + 1))}>Next</button></p>}
    </div>
  );
}

function ProductForm({ initial, onDone }) {
  const [f, setF] = useState(initial || { name: "", description: "", price: "", image: "" });
  const [busy, setBusy] = useState(false); const toast = useToast();
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    try { if (initial?._id) await apiPatch(`/api/products/${initial._id}`, f); else await apiPost("/api/products", f); toast(initial?._id ? "Product updated (may need re-approval)" : "Product submitted for approval"); onDone?.(); }
    catch (err) { toast(err.message, "error"); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className={`max-w-2xl space-y-4 p-6 ${cardCls}`}>
      <ImageUpload label="Product image" value={f.image} onChange={(v) => set("image", v)} />
      <div><label className="mb-1.5 block text-sm font-medium">Product name</label><input required className={inputCls} value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Margherita Pizza" /></div>
      <div><label className="mb-1.5 block text-sm font-medium">Description</label><textarea required rows={3} className={inputCls} value={f.description} onChange={(e) => set("description", e.target.value)} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="mb-1.5 block text-sm font-medium">Price (৳)</label><input required type="number" min="1" step="0.01" className={inputCls} value={f.price} onChange={(e) => set("price", e.target.value)} /></div>
        <div><label className="mb-1.5 block text-sm font-medium">Category</label><input className={inputCls} value="Pizza" disabled /></div>
      </div>
      <button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : initial?._id ? "Save changes" : "Submit for approval"}</button>
    </form>
  );
}

function MyProducts() {
  const { data, error, reload } = useFetch("/api/products/mine");
  const [editing, setEditing] = useState(null); const toast = useToast();
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  if (editing) return <ProductForm initial={editing} onDone={() => { setEditing(null); reload(); }} />;
  if (!data.items?.length) return <Empty title="No products yet" hint="Add your first pizza — it will be reviewed by an admin before appearing publicly." action={<Link href="/dashboard/add-product" className={`${btnPrimary} mt-4`}>Add Product</Link>} />;
  return <Table><thead className="border-b dark:border-zinc-800"><tr><Th>Product</Th><Th>Price</Th><Th>Category</Th><Th>Status</Th><Th>Actions</Th></tr></thead>
    <tbody>{data.items.map((p) => (
      <tr key={p._id} className="border-b last:border-0 dark:border-zinc-800">
        <Td><span className="flex items-center gap-2">{p.image ? <img src={p.image} alt="" className="h-9 w-9 rounded-lg object-cover" /> : "🍕"}<span className="font-medium">{p.name}</span></span></Td>
        <Td>{money(p.price)}</Td><Td>{p.category}</Td><Td><Badge>{p.status}</Badge></Td>
        <Td><span className="flex gap-1"><button onClick={() => setEditing(p)} className="rounded-full bg-zinc-100 px-3 py-1 font-medium hover:bg-zinc-200 dark:bg-zinc-800">Edit</button>
          <button onClick={async () => { if (!confirm("Delete this product?")) return; try { await apiDelete(`/api/products/${p._id}`); toast("Product deleted"); reload(); } catch (e) { toast(e.message, "error"); } }} className="rounded-full bg-red-100 px-3 py-1 font-medium text-red-700 dark:bg-red-900 dark:text-red-200">Delete</button></span></Td>
      </tr>))}</tbody></Table>;
}

function PremiumView() {
  const { refresh } = useCurrentUser();
  const { data, error, reload } = useFetch("/api/stripe/payment-status");
  const [busy, setBusy] = useState(false); const toast = useToast(); const router = useRouter();
  const cancelled = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("cancelled");
  async function checkout() { setBusy(true); try { const d = await apiPost("/api/stripe/create-checkout-session", {}); window.location.href = d.url; } catch (e) { toast(e.message, "error"); setBusy(false); } }
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  return (
    <div className="space-y-6">
      {cancelled && <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm dark:border-amber-900 dark:bg-amber-950">Payment was cancelled or not completed. Premium was not activated.</div>}
      <div className={`p-6 ${cardCls}`}>
        <h2 className="font-display text-2xl font-bold">{data.premium ? "Premium is active" : "Vendor Premium"}</h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{data.premium ? "You can add unlimited products. Thank you for supporting the marketplace." : "One-time payment unlocks product creation for vendors — for life, no subscription. Your email will be filled automatically at Stripe checkout."}</p>
        {!data.premium && <button disabled={busy} onClick={checkout} className={`${btnPrimary} mt-5`}>{busy ? "Opening Stripe…" : "Pay once with Stripe"}</button>}
        {data.premium && <p className="mt-4"><Link href="/dashboard/add-product" className={btnPrimary}>Add a product</Link></p>}
      </div>
      <div><h3 className="mb-3 font-display text-xl font-bold">Payment history</h3>
        {data.payments?.length ? <Table><thead className="border-b dark:border-zinc-800"><tr><Th>Amount</Th><Th>Status</Th><Th>Stripe session</Th><Th>Date</Th></tr></thead><tbody>
          {data.payments.map((p) => <tr key={p._id} className="border-b last:border-0 dark:border-zinc-800"><Td>{money(p.amount)} {p.currency}</Td><Td><Badge>{p.status}</Badge></Td><Td className="max-w-[220px] truncate text-xs">{p.stripeSessionId}</Td><Td>{fmtDate(p.verifiedAt || p.createdAt)}</Td></tr>)}
        </tbody></Table> : <Empty title="No payments yet" hint="Completed Premium payments will be listed here." />}
      </div>
      <button className={btnGhost} onClick={async () => { await refresh(); reload(); toast("Status refreshed"); router.refresh(); }}>Refresh premium status</button>
    </div>
  );
}

function UsersTable({ presetRole }) {
  const [search, setSearch] = useState(""); const [role, setRole] = useState(presetRole || ""); const [premium, setPremium] = useState(""); const [page, setPage] = useState(1);
  const q = new URLSearchParams({ page: String(page), limit: "15" });
  if (search) q.set("search", search); if (role) q.set("role", role); if (premium) q.set("premium", premium);
  const { data, error, reload } = useFetch(`/api/admin/users?${q}`);
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className={`${inputCls} max-w-xs`} placeholder="Search name or email…" value={search} onChange={(e) => { setPage(1); setSearch(e.target.value); }} />
        {!presetRole && <select className={`${inputCls} max-w-[170px]`} value={role} onChange={(e) => { setPage(1); setRole(e.target.value); }}><option value="">All roles</option><option value="user">Customers</option><option value="vendor">Vendors</option><option value="admin">Admins</option></select>}
        <select className={`${inputCls} max-w-[190px]`} value={premium} onChange={(e) => { setPage(1); setPremium(e.target.value); }}><option value="">All premium states</option><option value="true">Premium only</option><option value="false">Non-premium</option></select>
      </div>
      {data.items?.length ? <Table><thead className="border-b dark:border-zinc-800"><tr><Th>User</Th><Th>Role</Th><Th>Premium</Th><Th>Products</Th><Th>Joined</Th></tr></thead><tbody>
        {data.items.map((u) => <tr key={u.id} className="border-b last:border-0 dark:border-zinc-800"><Td><span className="flex items-center gap-2"><Avatar user={u} size="h-8 w-8" /><span><span className="font-medium">{u.name}</span><br /><span className="text-xs text-zinc-500">{u.email}</span></span></span></Td><Td><Badge>{u.role}</Badge></Td><Td>{u.premium ? "Premium" : "—"}</Td><Td>{u.role === "vendor" ? u.productCount : "—"}</Td><Td>{fmtDate(u.createdAt)}</Td></tr>)}
      </tbody></Table> : <Empty title="No users found" />}
      {data.totalPages > 1 && <p className="mt-3 text-center text-sm">Page {data.page} of {data.totalPages}</p>}
    </div>
  );
}

function Approvals() {
  const { data, error, reload } = useFetch("/api/products/admin/pending?limit=50");
  const toast = useToast();
  async function act(id, verb, okMsg) { try { await apiPatch(`/api/products/${id}/${verb}`, {}); toast(okMsg); reload(); } catch (e) { toast(e.message, "error"); } }
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  if (!data.items?.length) return <Empty title="No pending products" hint="New vendor submissions will appear here for review." />;
  return <div className="grid gap-4 md:grid-cols-2">{data.items.map((p) => (
    <article key={p._id} className={`overflow-hidden ${cardCls}`}>
      {p.image ? <img src={p.image} alt="" className="h-44 w-full object-cover" /> : <div className="flex h-44 items-center justify-center bg-zinc-100 font-display text-sm font-bold tracking-widest dark:bg-zinc-800">PIZZA</div>}
      <div className="p-5"><div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-lg font-bold">{p.name}</h3><Badge>{p.category}</Badge><Badge>{p.status}</Badge></div>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{p.description}</p>
        <p className="mt-2 text-xs text-zinc-500">Vendor: {p.vendorName} · {p.vendorEmail} · {money(p.price)} · {fmtDate(p.createdAt)}</p>
        <div className="mt-4 flex gap-2"><button onClick={() => act(p._id, "approve", "Product approved")} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">Approve</button><button onClick={() => act(p._id, "reject", "Product rejected")} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">Reject</button></div>
      </div></article>))}
  </div>;
}

function AllProducts() {
  const [status, setStatus] = useState(""); const [search, setSearch] = useState("");
  const q = new URLSearchParams({ limit: "50" }); if (status) q.set("status", status); if (search) q.set("search", search);
  const { data, error, reload } = useFetch(`/api/products/admin/all?${q}`);
  const toast = useToast();
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  return <div>
    <div className="mb-4 flex flex-wrap gap-3"><input className={`${inputCls} max-w-xs`} placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select className={`${inputCls} max-w-[170px]`} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option>pending</option><option>approved</option><option>rejected</option></select></div>
    {data.items?.length ? <Table><thead className="border-b dark:border-zinc-800"><tr><Th>Product</Th><Th>Vendor</Th><Th>Price</Th><Th>Status</Th><Th>Delete</Th></tr></thead><tbody>
      {data.items.map((p) => <tr key={p._id} className="border-b last:border-0 dark:border-zinc-800"><Td><span className="flex items-center gap-2">{p.image ? <img src={p.image} alt="" className="h-9 w-9 rounded-lg object-cover" /> : "PIZZA"}{p.name} <Badge>{p.category}</Badge></span></Td><Td>{p.vendorName}<br /><span className="text-xs text-zinc-500">{p.vendorEmail}</span></Td><Td>{money(p.price)}</Td><Td><Badge>{p.status}</Badge></Td><Td><button onClick={async () => { if (!confirm("Delete product?")) return; await apiDelete(`/api/products/${p._id}`); toast("Deleted"); reload(); }} className="font-medium text-red-600">Delete</button></Td></tr>)}
    </tbody></Table> : <Empty title="No products" />}
  </div>;
}

function PaymentsAdmin() {
  const { data, error, reload } = useFetch("/api/admin/payments?limit=50");
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (!data) return <Spinner />;
  if (!data.items?.length) return <Empty title="No payment records" hint="Verified Premium payments will appear here." />;
  return <Table><thead className="border-b dark:border-zinc-800"><tr><Th>Vendor</Th><Th>Amount</Th><Th>Status</Th><Th>Stripe session</Th><Th>Date</Th></tr></thead><tbody>
    {data.items.map((p) => <tr key={p._id} className="border-b last:border-0 dark:border-zinc-800"><Td>{p.userName}<br /><span className="text-xs text-zinc-500">{p.userEmail}</span></Td><Td>{money(p.amount)} {p.currency}</Td><Td><Badge>{p.status}</Badge></Td><Td className="max-w-[240px] truncate text-xs">{p.stripeSessionId}<br />{p.stripePaymentIntentId || ""}</Td><Td>{fmtDate(p.verifiedAt || p.createdAt)}</Td></tr>)}
  </tbody></Table>;
}

function ProfileView() {
  const { user, refresh } = useCurrentUser();
  const [name, setName] = useState(""); const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false); const toast = useToast();
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (user) { setName(user.name || ""); setImage(user.image || ""); } }, [user]);
  async function save(e) { e.preventDefault(); setBusy(true); try { await apiPatch("/api/me/profile", { name, image }); await refresh(); toast("Profile saved"); } catch (err) { toast(err.message, "error"); } finally { setBusy(false); } }
  if (!user) return <Spinner />;
  return <form onSubmit={save} className={`max-w-xl space-y-4 p-6 ${cardCls}`}>
    <div className="flex items-center gap-3"><Avatar user={{ ...user, image }} size="h-14 w-14" /><div><p className="font-semibold">{user.name}</p><p className="text-sm text-zinc-500">{user.email}</p><p className="mt-1 flex gap-1"><Badge>{user.role || "user"}</Badge>{user.role === "vendor" && <Badge>{user.premium ? "premium" : "free"}</Badge>}</p></div></div>
    <ImageUpload value={image} onChange={setImage} />
    <div><label className="mb-1.5 block text-sm font-medium">Name</label><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required /></div>
    <button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : "Save profile"}</button>
  </form>;
}

function SettingsView() {
  const { user } = useCurrentUser(); const router = useRouter();
  return <div className={`max-w-xl space-y-4 p-6 ${cardCls}`}>
    <h2 className="font-display text-xl font-bold">Settings</h2>
    <p className="text-sm text-zinc-500">Signed in as {user?.name} ({user?.email}) · Role: {user?.role || "user"}</p>
    <p className="text-sm text-zinc-500">Dark mode is the default. Use the theme toggle in the header to switch — your preference is saved on this device.</p>
    <div className="flex flex-wrap gap-2"><Link href="/dashboard/profile" className={btnGhost}>Profile Settings</Link><Link href="/" className={btnGhost}>Visit store</Link></div>
    <p className="text-xs text-zinc-500">Admin accounts are promoted manually in MongoDB (see PROJECT_CONTEXT.md). Roles cannot be changed from the client.</p>
    <button className={btnGhost} onClick={() => router.refresh()}>Reload dashboard data</button>
  </div>;
}

function AddProductGuard() {
  const { user } = useCurrentUser(); const router = useRouter();
  if (!user) return <Spinner />;
  if (!user.premium) return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center dark:border-amber-900 dark:bg-amber-950">
      <h2 className="font-display text-2xl font-bold">Premium required</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-300">Vendors must activate Premium (one-time payment) before adding products. The backend checks this on every product creation.</p>
      <Link href="/dashboard/premium" className={`${btnPrimary} mt-5`}>Go to Premium Status</Link>
    </div>
  );
  return <ProductForm onDone={() => router.push("/dashboard/products")} />;
}

export default function SectionPage({ params }) {
  const { section } = use(params);
  const { user } = useCurrentUser();
  const titles = { orders: "My Orders", products: "My Products", "add-product": "Add Product", "incoming-orders": "Incoming Orders", premium: "Premium Status", profile: "Profile Settings", users: "All Users", vendors: "All Vendors", customers: "All Customers", approvals: "Product Approvals", "all-products": "All Products", "all-orders": "All Orders", payments: "Payment Records", settings: "Settings" };
  let body = null;
  if (section === "orders") body = <OrdersTable url="/api/orders/my" mode="customer" />;
  else if (section === "incoming-orders") body = <OrdersTable url="/api/orders/incoming" mode="vendor" />;
  else if (section === "all-orders") body = <OrdersTable url="/api/orders/admin/all" mode="admin" />;
  else if (section === "products") body = <MyProducts />;
  else if (section === "add-product") body = <AddProductGuard />;
  else if (section === "premium") body = <PremiumView />;
  else if (section === "profile") body = <ProfileView />;
  else if (section === "users") body = <UsersTable />;
  else if (section === "vendors") body = <UsersTable presetRole="vendor" />;
  else if (section === "customers") body = <UsersTable presetRole="user" />;
  else if (section === "approvals") body = <Approvals />;
  else if (section === "all-products") body = <AllProducts />;
  else if (section === "payments") body = <PaymentsAdmin />;
  else if (section === "settings") body = <SettingsView />;
  else body = <Empty title="Page not found" hint="This dashboard section does not exist for your role." action={<Link href="/dashboard" className={`${btnPrimary} mt-4`}>Go to Overview</Link>} />;
  return <div><h2 className="mb-5 font-display text-2xl font-extrabold">{titles[section] || "Dashboard"}</h2>{user ? body : <Spinner />}</div>;
}
