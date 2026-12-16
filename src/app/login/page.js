"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, signOut } from "../../lib/auth-client";
import { useCurrentUser } from "../../lib/useUser";
import { useToast } from "../../components/Providers";
import { btnGhost, btnPrimary, cardCls, inputCls } from "../../components/ui";

function Form() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false);
  const router = useRouter(); const params = useSearchParams(); const toast = useToast();
  const { user, loading: userLoading } = useCurrentUser();
  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";
  useEffect(() => { if (params.get("error") === "google") toast(`Google login failed. Check the Google Console redirect URI (${serverUrl}/api/auth/callback/google).`, "error"); }, [params, toast, serverUrl]);
  // Already logged in? Skip the login form entirely and go to the dashboard.
  useEffect(() => { if (user) router.replace(params.get("next") || "/dashboard"); }, [user, params, router]);
  if (userLoading) return <p className="py-6 text-center text-sm text-zinc-500">Checking your session…</p>;
  if (user) return (
    <div className="py-4 text-center">
      <h2 className="font-display text-2xl font-bold">You&apos;re already logged in</h2>
      <p className="mt-2 text-sm text-zinc-500">{user.name} ({user.email}) · {user.role || "user"}</p>
      <p className="mt-1 text-sm text-zinc-500">Redirecting you to your dashboard…</p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href={params.get("next") || "/dashboard"} className={btnPrimary}>Go to Dashboard</Link>
        <button onClick={async () => { await signOut(); router.push("/login"); router.refresh(); }} className={btnGhost}>Logout</button>
      </div>
    </div>
  );
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    let error;
    try { ({ error } = await signIn.email({ email, password })); }
    catch { error = { message: "Cannot reach the server. Make sure the Express backend is running on port 8000." }; }
    setBusy(false);
    if (error) return toast(error.message || "Login failed", "error");
    toast("Welcome back!"); router.push(params.get("next") || "/dashboard");
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div><label className="mb-1.5 block text-sm font-medium">Email</label><input required type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div><label className="mb-1.5 block text-sm font-medium">Password</label><input required type="password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Logging in…" : "Login"}</button>
      <button type="button" onClick={() => signIn.social({ provider: "google", callbackURL: `${window.location.origin}/dashboard`, errorCallbackURL: `${window.location.origin}/login?error=google` })} className="w-full rounded-full border border-zinc-300 py-2.5 text-sm font-semibold hover:border-red-600 dark:border-zinc-700">Continue with Google</button>
    </form>
  );
}
export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className={`${cardCls} p-6 sm:p-8`}>
        <h1 className="font-display text-3xl font-extrabold">Login</h1>
        <p className="mb-6 mt-1 text-sm text-zinc-500">New here? <Link href="/signup" className="font-semibold text-red-600 hover:underline">Create an account</Link></p>
        <Suspense><Form /></Suspense>
      </div>
    </div>
  );
}
