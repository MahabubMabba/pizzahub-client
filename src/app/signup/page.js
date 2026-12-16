"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "../../lib/auth-client";
import { useToast } from "../../components/Providers";
import ImageUpload from "../../components/ImageUpload";
import { btnPrimary, cardCls, inputCls } from "../../components/ui";

export default function SignupPage() {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); const [role, setRole] = useState("user");
  const [image, setImage] = useState(""); const [busy, setBusy] = useState(false);
  const router = useRouter(); const toast = useToast();
  useEffect(() => { if (new URLSearchParams(window.location.search).get("error") === "google") toast("Google signup failed. Check the Google Console redirect URI (http://localhost:8000/api/auth/callback/google).", "error"); }, [toast]);
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    let error;
    try { ({ error } = await signUp.email({ name, email, password, image: image || undefined, role })); }
    catch { error = { message: "Cannot reach the server. Make sure the Express backend is running on port 8000." }; }
    setBusy(false);
    if (error) return toast(error.message || "Signup failed", "error");
    toast(role === "vendor" ? "Vendor account created! Activate Premium from your dashboard to sell." : "Account created — welcome!");
    router.push("/dashboard");
  }
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className={`${cardCls} p-6 sm:p-8`}>
        <h1 className="font-display text-3xl font-extrabold">Create account</h1>
        <p className="mb-6 mt-1 text-sm text-zinc-500">Already registered? <Link href="/login" className="font-semibold text-red-600 hover:underline">Login</Link></p>
        <form onSubmit={submit} className="space-y-4">
          <ImageUpload value={image} onChange={setImage} />
          <div><label className="mb-1.5 block text-sm font-medium">Full name</label><input required className={inputCls} value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div><label className="mb-1.5 block text-sm font-medium">Email</label><input required type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div><label className="mb-1.5 block text-sm font-medium">Password</label><input required type="password" minLength={8} className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          <div><label className="mb-1.5 block text-sm font-medium">I am joining as</label>
            <select className={inputCls} value={role} onChange={(e) => setRole(e.target.value)}><option value="user">Customer</option><option value="vendor">Vendor</option></select>
          </div>
          <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Creating account…" : "Sign up"}</button>
          <button type="button" onClick={() => signUp.social({ provider: "google", callbackURL: `${window.location.origin}/dashboard`, newUserCallbackURL: `${window.location.origin}/dashboard`, errorCallbackURL: `${window.location.origin}/signup?error=google` })} className="w-full rounded-full border border-zinc-300 py-2.5 text-sm font-semibold hover:border-red-600 dark:border-zinc-700">Continue with Google</button>
          <p className="text-center text-xs text-zinc-500">Google sign-up starts as a Customer. Vendors: sign up with email, or ask an admin to update your role.</p>
        </form>
      </div>
    </div>
  );
}
