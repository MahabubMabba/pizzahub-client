"use client";
import { useEffect, useState } from "react";
import { apiGet } from "../../lib/api";
import ProductCard from "../../components/ProductCard";
import { Empty, ErrorBox, Spinner, btnGhost, inputCls } from "../../components/ui";

export default function BrowsePage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState(""); const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1); const [pages, setPages] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      const q = new URLSearchParams({ page: String(page), limit: "12", sort });
      if (search) q.set("search", search);
      if (minPrice) q.set("minPrice", minPrice);
      if (maxPrice) q.set("maxPrice", maxPrice);
      setItems(null); setError("");
      apiGet(`/api/products/public?${q}`).then((d) => { setItems(d.items); setPages(d.totalPages || 1); }).catch((e) => { setError(e.message); setItems([]); });
    }, 300);
    return () => clearTimeout(t);
  }, [search, sort, minPrice, maxPrice, page]);
  const resetPage = (fn) => (v) => { setPage(1); fn(v); };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold">Browse Pizzas</h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">Approved pizzas from local vendors.</p>
      <div className="mt-6 grid gap-3 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <input className={inputCls} placeholder="Search by name…" value={search} onChange={(e) => resetPage(setSearch)(e.target.value)} />
        <input className={inputCls} type="number" min="0" placeholder="Min ৳" value={minPrice} onChange={(e) => resetPage(setMinPrice)(e.target.value)} />
        <input className={inputCls} type="number" min="0" placeholder="Max ৳" value={maxPrice} onChange={(e) => resetPage(setMaxPrice)(e.target.value)} />
        <select className={inputCls} value={sort} onChange={(e) => resetPage(setSort)(e.target.value)}>
          <option value="newest">Newest first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
        </select>
      </div>
      <div className="mt-8">
        {error && <ErrorBox message={error} />}
        {!items ? <Spinner label="Loading pizzas…" /> : items.length === 0 ? <Empty title="No pizzas found" hint="Try a different search or price range." /> : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map((p) => <ProductCard key={p._id} product={p} />)}</div>
            {pages > 1 && <div className="mt-8 flex items-center justify-center gap-3"><button disabled={page <= 1} onClick={() => setPage(page - 1)} className={btnGhost}>Previous</button><span className="text-sm">Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => setPage(page + 1)} className={btnGhost}>Next</button></div>}
          </>
        )}
      </div>
    </div>
  );
}
