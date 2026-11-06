"use client";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { bookingSchema, tripLabels, TRIP_TYPES, type TripTypeValue } from "@/lib/validation";
import { inr } from "@/lib/format";

type CarOpt = { slug: string; name: string; seats: number; available: boolean };
type RouteOpt = { slug: string; fromCity: string; toCity: string; fares: Record<string, number> | null };
type Initial = { car?: string; type?: string; pickup?: string; drop?: string; route?: string };

const pad = (n: number) => String(n).padStart(2, "0");
const toLocalInput = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const toIso = (v: string) => (v && !Number.isNaN(new Date(v).getTime()) ? new Date(v).toISOString() : "");

export default function BookingForm({ cars, routes, initial }: { cars: CarOpt[]; routes: RouteOpt[]; initial: Initial }) {
  const router = useRouter();
  const clientKey = useRef(typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
  const minNow = useMemo(() => toLocalInput(new Date(Date.now() + 5 * 60_000)), []);

  const [f, setF] = useState({
    tripType: (TRIP_TYPES as readonly string[]).includes(initial.type ?? "") ? (initial.type as TripTypeValue) : "ONE_WAY",
    pickup: initial.pickup ?? "", drop: initial.drop ?? "", routeSlug: initial.route ?? "",
    pickupAt: "", returnAt: "", carSlug: cars.some((c) => c.slug === initial.car && c.available) ? initial.car! : "",
    passengers: "1", name: "", phone: "", email: "", notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"form" | "review">("form");
  const [busy, setBusy] = useState(false);
  const [apiError, setApiError] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: "" }));
  };
  const car = cars.find((c) => c.slug === f.carSlug);
  const route = routes.find((r) => r.slug === f.routeSlug);
  const estimate = f.tripType === "ONE_WAY" && route && car ? route.fares?.[car.slug] ?? null : null;

  const payload = () => ({
    clientKey: clientKey.current, tripType: f.tripType, pickup: f.pickup, drop: f.drop || undefined,
    pickupAt: toIso(f.pickupAt), returnAt: f.tripType === "ROUND_TRIP" ? toIso(f.returnAt) || undefined : undefined,
    carSlug: f.carSlug, routeSlug: f.routeSlug || undefined, passengers: f.passengers === "" ? NaN : Number(f.passengers),
    name: f.name, phone: f.phone, email: f.email, notes: f.notes || undefined,
  });

  function review(e: React.FormEvent) {
    e.preventDefault();
    const parsed = bookingSchema.safeParse(payload());
    const errs: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] ||= i.message;
    if (car && Number(f.passengers) > car.seats) errs.passengers = `${car.name} seats up to ${car.seats} passengers`;
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setApiError("");
    setStep("review");
    window.scrollTo({ top: 0 });
  }

  async function confirm() {
    if (busy) return; // prevents double submit
    setBusy(true);
    setApiError("");
    try {
      const res = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload()) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reference) {
        router.push(`/booking/confirmation/${data.reference}`);
        return; // keep busy while navigating
      }
      if (data.fields) {
        const errs: Record<string, string> = {};
        for (const [k, v] of Object.entries(data.fields as Record<string, string[]>)) errs[k] = v[0];
        setErrors(errs);
        setStep("form");
      }
      setApiError(data.error ?? "Could not create the booking. Please try again.");
    } catch {
      setApiError("Network problem. Check your connection and try again.");
    }
    setBusy(false);
  }

  const Field = ({ id, label, error, hint, children, full }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode; full?: boolean }) => (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="hint" id={`${id}-h`}>{hint}</p>}
      {error && <p className="err" id={`${id}-e`} role="alert">{error}</p>}
    </div>
  );
  const aria = (k: string) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `${k}-e` : undefined });

  if (step === "review") {
    const rows: [string, string][] = [
      ["Trip", tripLabels[f.tripType]], ["Pickup", f.pickup], ...(f.drop ? ([["Drop", f.drop]] as [string, string][]) : []),
      ["Pickup time", new Date(f.pickupAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })],
      ...(f.tripType === "ROUND_TRIP" ? ([["Return", new Date(f.returnAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })]] as [string, string][]) : []),
      ["Vehicle", car?.name ?? ""], ["Passengers", f.passengers], ["Name", f.name], ["Mobile", f.phone], ["Email", f.email],
      ...(f.notes ? ([["Instructions", f.notes]] as [string, string][]) : []),
      ["Estimated fare", estimate ? inr(estimate) : "To be confirmed by our team"],
    ];
    return (
      <div className="panel">
        <h2>Review your booking</h2>
        {apiError && <div className="alert error" role="alert">{apiError}</div>}
        <dl className="summary">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className="hint">Nothing is charged now. You will get a booking reference and can then send the details on WhatsApp{estimate ? " or pay online" : ""}.</p>
        <div className="row">
          <button className="btn btn-primary" onClick={confirm} disabled={busy}>{busy ? "Creating booking…" : "Confirm booking"}</button>
          <button className="btn btn-outline" onClick={() => setStep("form")} disabled={busy}>Edit details</button>
        </div>
      </div>
    );
  }

  return (
    <form className="panel" onSubmit={review} noValidate>
      {apiError && <div className="alert error" role="alert">{apiError}</div>}
      <div className="form two">
        <Field id="tripType" label="Trip type">
          <select id="tripType" value={f.tripType} onChange={set("tripType")}>{TRIP_TYPES.map((t) => <option key={t} value={t}>{tripLabels[t]}</option>)}</select>
        </Field>
        <Field id="routeSlug" label="Popular route (optional)" hint="Pick one to fill the locations and see a fare when available.">
          <select id="routeSlug" value={f.routeSlug} onChange={(e) => {
            const r = routes.find((x) => x.slug === e.target.value);
            setF((p) => ({ ...p, routeSlug: e.target.value, pickup: r ? r.fromCity : p.pickup, drop: r ? r.toCity : p.drop }));
          }}>
            <option value="">Not listed / custom</option>
            {routes.map((r) => <option key={r.slug} value={r.slug}>{r.fromCity} to {r.toCity}</option>)}
          </select>
        </Field>
        <Field id="pickup" label="Pickup location" error={errors.pickup}>
          <input id="pickup" value={f.pickup} onChange={set("pickup")} autoComplete="street-address" {...aria("pickup")} />
        </Field>
        <Field id="drop" label={f.tripType === "LOCAL" ? "Drop location (optional)" : "Drop location"} error={errors.drop}>
          <input id="drop" value={f.drop} onChange={set("drop")} {...aria("drop")} />
        </Field>
        <Field id="pickupAt" label="Pickup date and time" error={errors.pickupAt}>
          <input id="pickupAt" type="datetime-local" min={minNow} value={f.pickupAt} onChange={set("pickupAt")} {...aria("pickupAt")} />
        </Field>
        {f.tripType === "ROUND_TRIP" && (
          <Field id="returnAt" label="Return date and time" error={errors.returnAt}>
            <input id="returnAt" type="datetime-local" min={f.pickupAt || minNow} value={f.returnAt} onChange={set("returnAt")} {...aria("returnAt")} />
          </Field>
        )}
        <Field id="carSlug" label="Vehicle" error={errors.carSlug}>
          <select id="carSlug" value={f.carSlug} onChange={set("carSlug")} {...aria("carSlug")}>
            <option value="">Choose a vehicle</option>
            {cars.map((c) => <option key={c.slug} value={c.slug} disabled={!c.available}>{c.name} (up to {c.seats}){c.available ? "" : " - unavailable"}</option>)}
          </select>
        </Field>
        <Field id="passengers" label="Passengers" error={errors.passengers}>
          <input id="passengers" type="number" inputMode="numeric" min={1} max={car?.seats ?? 20} value={f.passengers} onChange={set("passengers")} {...aria("passengers")} />
        </Field>
        <Field id="name" label="Your name" error={errors.name}>
          <input id="name" value={f.name} onChange={set("name")} autoComplete="name" {...aria("name")} />
        </Field>
        <Field id="phone" label="Mobile number" error={errors.phone}>
          <input id="phone" type="tel" inputMode="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="10-digit number" {...aria("phone")} />
        </Field>
        <Field id="email" label="Email address" error={errors.email} full>
          <input id="email" type="email" value={f.email} onChange={set("email")} autoComplete="email" {...aria("email")} />
        </Field>
        <Field id="notes" label="Special instructions (optional)" error={errors.notes} full>
          <textarea id="notes" value={f.notes} onChange={set("notes")} maxLength={500} {...aria("notes")} />
        </Field>
        <div className="full">
          <p className="price" aria-live="polite">Estimated fare: {estimate ? inr(estimate) : "to be confirmed by our team"}</p>
          <button className="btn btn-primary" type="submit">Review booking</button>
        </div>
      </div>
    </form>
  );
}
