export function Spinner({ label = "Loading…" }) {
  return <div className="flex items-center gap-3 py-10 text-sm text-zinc-500 dark:text-zinc-400"><span className="h-5 w-5 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />{label}</div>;
}
export function Empty({ title, hint, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <h3 className="font-semibold">{title}</h3>{hint && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{hint}</p>}{action}
    </div>
  );
}
export function ErrorBox({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
      {message} {onRetry && <button onClick={onRetry} className="ml-2 font-semibold underline">Retry</button>}
    </div>
  );
}
const badgeColors = {
  approved: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
  cancelled: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  accepted: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  vendor: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  user: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  pizza: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
  premium: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  free: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};
export function Badge({ children }) {
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeColors[String(children).toLowerCase()] || "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"}`}>{children}</span>;
}
export function Avatar({ user, size = "h-9 w-9" }) {
  if (user?.image) return <img src={user.image} alt="" className={`${size} rounded-full object-cover ring-2 ring-red-600/40`} />;
  return <span className={`${size} inline-flex shrink-0 items-center justify-center rounded-full bg-red-700 font-bold text-white`}>{(user?.name || "?").slice(0, 1).toUpperCase()}</span>;
}
export function PizzaPlaceholder({ className = "h-48" }) {
  return <div className={`flex ${className} items-center justify-center bg-zinc-900`}><span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-amber-500/70 bg-zinc-800 text-center font-display text-xs font-bold tracking-widest text-amber-400">PIZZA</span></div>;
}
export const inputCls = "w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-red-500 disabled:opacity-50";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium hover:border-red-600 hover:text-red-700 dark:border-zinc-700 dark:hover:text-red-400";
export const cardCls = "rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900";
