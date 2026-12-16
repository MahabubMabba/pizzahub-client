import Link from "next/link";
import { money } from "../lib/api";
import { Badge, PizzaPlaceholder } from "./ui";

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <Link href={`/products/${product._id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          {product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <PizzaPlaceholder className="h-48" />}
          <span className="absolute left-3 top-3"><Badge>{product.category}</Badge></span>
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product._id}`} className="font-display text-lg font-bold leading-snug hover:text-red-600">{product.name}</Link>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">{product.description}</p>
        <p className="mt-2 text-xs text-zinc-500">by <span className="font-medium text-zinc-700 dark:text-zinc-300">{product.vendorName || "Local vendor"}</span></p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-extrabold text-red-600 dark:text-red-400">{money(product.price)}</span>
          <Link href={`/products/${product._id}`} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Order Now</Link>
        </div>
      </div>
    </article>
  );
}
