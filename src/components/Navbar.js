"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "../lib/useUser";
import { signOut } from "../lib/auth-client";
import { useTheme, useToast } from "./Providers";
import { Avatar, Badge } from "./ui";

export default function Navbar() {
  const { user } = useCurrentUser();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter(); const toast = useToast();
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-500 bg-red-700 font-display text-xs font-extrabold text-white">PH</span>
          <span className="leading-tight"><span className="block font-display text-lg font-bold text-red-600">PizzaHub</span><span className="block text-[11px] tracking-wide text-zinc-500 dark:text-zinc-400">Ordering Platform</span></span>
        </Link>
        <nav className="mx-auto hidden items-center gap-6 text-sm font-medium md:flex">
          <Link className="hover:text-red-600" href="/">Home</Link>
          <Link className="hover:text-red-600" href="/browse">Browse Pizzas</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700">{theme === "dark" ? "Light" : "Dark"}</button>
          {user ? (
            <>
              <span className="hidden sm:block"><Badge>{user.role || "user"}</Badge></span>
              <Link href="/dashboard" className="hidden items-center gap-2 rounded-full border border-zinc-300 py-1 pl-1 pr-3 text-sm font-medium hover:border-red-600 sm:flex dark:border-zinc-700">
                <Avatar user={user} size="h-7 w-7" /><span className="max-w-28 truncate">{user.name}</span>
              </Link>
              <button onClick={async () => { await signOut(); toast("Logged out"); router.push("/"); }} className="text-sm font-medium text-red-600 hover:underline">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium hover:text-red-600">Login</Link>
              <Link href="/signup" className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
