"use client";
import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { apiPost } from "../../lib/api";
import { useCurrentUser } from "../../lib/useUser";
import { btnPrimary, cardCls } from "../../components/ui";

function Inner() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [state, setState] = useState("verifying");
  const [msg, setMsg] = useState("");
  const { refresh } = useCurrentUser();
  const verify = useCallback(async () => {
    if (!sessionId) { setState("missing"); return; }
    setState("verifying"); setMsg("");
    try { await apiPost("/api/stripe/verify-payment", { sessionId }); await refresh(); setState("done"); }
    catch (e) { setState("error"); setMsg(e.message); }
  }, [sessionId, refresh]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { verify(); }, [verify]);
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className={`${cardCls} p-8`}>
        {state === "verifying" && <><h1 className="font-display text-2xl font-bold">Verifying your payment…</h1><p className="mt-2 text-sm text-zinc-500">Confirming with Stripe on the server. Please keep this tab open.</p></>}
        {state === "done" && <><h1 className="font-display text-2xl font-bold">Premium activated!</h1><p className="mt-2 text-sm text-zinc-500">Your payment was verified by the server and Premium is now active. You can add products right away — no need to log in again.</p><Link href="/dashboard/add-product" className={`${btnPrimary} mt-6`}>Add your first product</Link></>}
        {state === "error" && <><h1 className="font-display text-2xl font-bold">Verification pending</h1><p className="mt-2 text-sm text-zinc-500">{msg || "We could not verify this payment yet."} You can safely retry — verification is idempotent and will not charge you again.</p><div className="mt-6 flex justify-center gap-2"><button onClick={verify} className={btnPrimary}>Retry verification</button><Link href="/dashboard/premium" className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium dark:border-zinc-700">Premium status</Link></div></>}
        {state === "missing" && <><h1 className="font-display text-2xl font-bold">No payment session found</h1><p className="mt-2 text-sm text-zinc-500">This page needs a Stripe session id. If you already paid, open Premium Status to check.</p><Link href="/dashboard/premium" className={`${btnPrimary} mt-6`}>Check Premium status</Link></>}
      </div>
    </div>
  );
}
export default function PaymentSuccessPage() { return <Suspense fallback={<div className="py-16 text-center">Loading…</div>}><Inner /></Suspense>; }
