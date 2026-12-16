import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "../components/Providers";
import Navbar from "../components/Navbar";
import Link from "next/link";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata = { title: "PizzaHub — Pizza Ordering Platform", description: "Order fresh pizzas from local vendors." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
              <div><p className="font-display text-lg font-bold text-red-600">PizzaHub</p><p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Fresh pizzas from trusted local vendors, ordered in minutes.</p></div>
              <div className="text-sm"><p className="font-semibold">Explore</p><Link className="mt-2 block hover:text-red-600" href="/browse">Browse Pizzas</Link><Link className="block hover:text-red-600" href="/dashboard">Your dashboard</Link></div>
              <div className="text-sm"><p className="font-semibold">Sell with us</p><p className="mt-2 text-zinc-500 dark:text-zinc-400">Register as a vendor, activate Premium once, and start selling.</p><Link className="mt-2 block font-medium text-red-600 hover:underline" href="/signup">Become a vendor</Link></div>
            </div>
            <p className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800">© {new Date().getFullYear()} PizzaHub</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
