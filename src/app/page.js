"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiGet } from "../lib/api";
import ProductCard from "../components/ProductCard";
import { Empty, ErrorBox, Spinner } from "../components/ui";

export default function Home() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const load = () => { /* eslint-disable-next-line react-hooks/set-state-in-effect */ setError(""); apiGet("/api/products/public?limit=6").then((d) => setItems(d.items)).catch((e) => { setError(e.message); setItems([]); }); };
  useEffect(load, []);
  return (
    <div>
      <section className="border-b border-zinc-800 bg-black text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">Fresh pizza, straight from local ovens.</h1>
            <p className="mt-4 max-w-md text-zinc-400">Browse approved pizzas from nearby vendors, order in seconds, and follow along as your vendor accepts and completes your order.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/browse" className="rounded-full bg-red-600 px-6 py-3 font-semibold hover:bg-red-500">Browse Pizzas</Link>
              <Link href="/signup" className="rounded-full border border-zinc-700 px-6 py-3 font-semibold hover:border-red-600">Sell Pizza</Link>
            </div>
          </div>
          <div className="mx-auto flex h-72 w-72 items-center justify-center rounded-full border-8 border-amber-500/80 bg-zinc-900 shadow-2xl md:h-96 md:w-96" aria-hidden>
            <div className="text-center"><p className="font-display text-3xl font-extrabold tracking-widest text-amber-400">PIZZA</p><p className="mt-1 text-xs tracking-widest text-red-500">FRESH · HOT · FAST</p></div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[["Pizza", "Wood-fired style pies with your favourite toppings.", "/browse"], ["Order in minutes", "Pick a pizza, choose quantity, place your order.", "/browse"], ["Sell your pizza", "Vendors activate Premium once and add unlimited products.", "/signup"]].map(([t, d, href]) => (
            <Link key={t} href={href} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="font-display text-xl font-bold">{t}</h2><p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{d}</p>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex items-end justify-between">
          <h2 className="font-display text-3xl font-extrabold">Featured pizzas</h2>
          <Link href="/browse" className="text-sm font-semibold text-red-600 hover:underline">See all</Link>
        </div>
        <div className="mt-6">
          {error && <ErrorBox message={error} onRetry={load} />}
          {!items ? <Spinner /> : items.length === 0 ? <Empty title="No pizzas yet" hint="Approved vendor pizzas will appear here soon." /> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p._id} product={p} />)}</div>
          )}
        </div>
      </section>
    </div>
  );
}
