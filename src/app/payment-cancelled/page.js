import Link from "next/link";
import { btnPrimary, cardCls } from "../../components/ui";
export default function PaymentCancelledPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className={`${cardCls} p-8`}>
        <h1 className="font-display text-2xl font-bold">Payment cancelled</h1>
        <p className="mt-2 text-sm text-zinc-500">No charge was made and Premium was not activated. You can try again any time.</p>
        <Link href="/dashboard/premium" className={`${btnPrimary} mt-6`}>Back to Premium Status</Link>
      </div>
    </div>
  );
}
