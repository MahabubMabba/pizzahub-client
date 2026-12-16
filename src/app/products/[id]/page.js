"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiGet, apiPost, money } from "../../../lib/api";
import { useCurrentUser } from "../../../lib/useUser";
import { useToast } from "../../../components/Providers";
import { Badge, ErrorBox, PizzaPlaceholder, Spinner, btnPrimary } from "../../../components/ui";

export default function ProductDetail({ params }) {
  const { id } = use(params);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const { user } = useCurrentUser();
  const router = useRouter(); const toast = useToast();
  useEffect(() => { apiGet(`/api/products/${id}`).then((d) => setProduct(d.product)).catch((e) => setError(e.message)); }, [id]);
  async function order() {
    if (!user) return router.push(`/login?next=${encodeURIComponent(`/products/${id}`)}`);
    setBusy(true);
    try { await apiPost("/api/orders", { productId: id, quantity: qty }); toast("Order placed! The vendor will confirm it soon."); router.push("/dashboard/orders"); }
    catch (e) { toast(e.message, "error"); } finally { setBusy(false); }
  }
  if (error) return <div className="mx-auto max-w-3xl px-4 py-10"><ErrorBox message={error} /></div>;
  if (!product) return <div className="mx-auto max-w-3xl px-4 py-10"><Spinner /></div>;
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {product.image ? <img src={product.image} alt={product.name} className="h-80 w-full object-cover" /> : <PizzaPlaceholder className="h-80" />}
      </div>
      <div>
        <Badge>{product.category}</Badge>
        <h1 className="mt-3 font-display text-4xl font-extrabold">{product.name}</h1>
        <p className="mt-1 text-sm text-zinc-500">by {product.vendorName}</p>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-300">{product.description}</p>
        <p className="mt-5 text-3xl font-extrabold text-red-600 dark:text-red-400">{money(product.price)}</p>
        <div className="mt-6 flex items-center gap-3">
          <label className="text-sm font-medium">Quantity</label>
          <div className="flex items-center rounded-full border border-zinc-300 dark:border-zinc-700">
            <button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="w-8 text-center font-semibold">{qty}</span>
            <button className="px-3 py-2" onClick={() => setQty(Math.min(50, qty + 1))}>+</button>
          </div>
          <span className="font-semibold">Total: {money(product.price * qty)}</span>
        </div>
        <button disabled={busy} onClick={order} className={`${btnPrimary} mt-6 w-full sm:w-auto`}>{busy ? "Placing order…" : "Order Now"}</button>
        <p className="mt-3 text-xs text-zinc-500">Demo Payment — no real online payment is taken for food orders. Pay the vendor on delivery.</p>
        <p className="mt-2 text-sm"><Link className="text-red-600 hover:underline" href="/browse">← Back to Browse Pizzas</Link></p>
      </div>
    </div>
  );
}
