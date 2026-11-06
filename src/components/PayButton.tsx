"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

declare global {
  interface Window { Razorpay?: new (opts: Record<string, unknown>) => { open(): void; on(ev: string, cb: (r: unknown) => void): void } }
}

function loadScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function PayButton({ reference, label, retry }: { reference: string; label: string; retry?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok" | "info"; text: string } | null>(null);

  async function pay() {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    try {
      if (!(await loadScript()) || !window.Razorpay) throw new Error("Could not load the payment window. Check your connection and retry.");
      const res = await fetch("/api/payments/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reference }) });
      const o = await res.json();
      if (!res.ok) throw new Error(o.error ?? "Could not start the payment.");
      const rzp = new window.Razorpay({
        key: o.keyId, amount: o.amount, currency: o.currency, order_id: o.orderId, name: o.name, description: `Booking ${reference}`, prefill: o.prefill,
        handler: async (r: Record<string, string>) => {
          setMsg({ type: "info", text: "Verifying your payment…" });
          const v = await fetch("/api/payments/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) });
          if (v.ok) { setMsg({ type: "ok", text: "Payment received and verified." }); router.refresh(); }
          else setMsg({ type: "error", text: "We could not verify the payment yet. If money was deducted, contact us with your booking reference." });
          setBusy(false);
        },
        modal: { ondismiss: () => { setBusy(false); setMsg({ type: "info", text: "Payment window closed. You can try again." }); } },
      });
      rzp.on("payment.failed", () => { setBusy(false); setMsg({ type: "error", text: "Payment failed. No booking is marked paid. Please retry." }); });
      rzp.open();
    } catch (e) {
      setMsg({ type: "error", text: e instanceof Error ? e.message : "Payment could not start." });
      setBusy(false);
    }
  }

  return (
    <div>
      {msg && <div className={`alert ${msg.type}`} role={msg.type === "error" ? "alert" : "status"}>{msg.text}</div>}
      <button className="btn btn-dark" onClick={pay} disabled={busy}>{busy ? "Please wait…" : retry ? `Retry payment: ${label}` : label}</button>
    </div>
  );
}
