"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

async function patch(url: string, body: unknown) {
  const r = await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? "Save failed");
}

export function BookingStatus({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [v, setV] = useState(status);
  const [err, setErr] = useState("");
  return (
    <>
      <select aria-label="Booking status" value={v} onChange={async (e) => {
        const prev = v; setV(e.target.value); setErr("");
        try { await patch(`/api/admin/bookings/${id}`, { status: e.target.value }); router.refresh(); } catch (x) { setV(prev); setErr((x as Error).message); }
      }}>
        {["PENDING", "CONFIRMED", "ASSIGNED", "COMPLETED", "CANCELLED"].map((s) => <option key={s}>{s}</option>)}
      </select>
      {err && <p className="err">{err}</p>}
    </>
  );
}

export function CarRow({ car }: { car: { id: string; name: string; seats: number; luggage: string; baseFare: number | null; available: boolean; imageUrl: string } }) {
  const [s, setS] = useState({ seats: String(car.seats), luggage: car.luggage, baseFare: car.baseFare ? String(car.baseFare) : "", available: car.available, imageUrl: car.imageUrl });
  const [msg, setMsg] = useState("");
  return (
    <tr>
      <td><strong>{car.name}</strong></td>
      <td><input type="number" aria-label="Seats" value={s.seats} onChange={(e) => setS({ ...s, seats: e.target.value })} /></td>
      <td><input type="text" aria-label="Luggage" value={s.luggage} onChange={(e) => setS({ ...s, luggage: e.target.value })} /></td>
      <td><input type="number" aria-label="Starting fare" placeholder="not set" value={s.baseFare} onChange={(e) => setS({ ...s, baseFare: e.target.value })} /></td>
      <td><input type="text" aria-label="Image path" style={{ width: 200 }} value={s.imageUrl} onChange={(e) => setS({ ...s, imageUrl: e.target.value })} /></td>
      <td><label><input type="checkbox" checked={s.available} onChange={(e) => setS({ ...s, available: e.target.checked })} /> Available</label></td>
      <td>
        <button className="btn btn-dark" style={{ minHeight: 38 }} onClick={async () => {
          try {
            await patch(`/api/admin/cars/${car.id}`, { seats: Number(s.seats), luggage: s.luggage, baseFare: s.baseFare ? Number(s.baseFare) : null, available: s.available, imageUrl: s.imageUrl });
            setMsg("Saved");
          } catch (x) { setMsg((x as Error).message); }
        }}>Save</button>
        {msg && <span className="hint"> {msg}</span>}
      </td>
    </tr>
  );
}

export function RouteFares({ route, cars }: { route: { id: string; label: string; fares: Record<string, number> | null }; cars: { slug: string; name: string }[] }) {
  const [fares, setFares] = useState<Record<string, string>>(Object.fromEntries(cars.map((c) => [c.slug, route.fares?.[c.slug] ? String(route.fares[c.slug]) : ""])));
  const [msg, setMsg] = useState("");
  return (
    <tr>
      <td><strong>{route.label}</strong></td>
      {cars.map((c) => (
        <td key={c.slug}><input type="number" aria-label={`${route.label} fare for ${c.name}`} placeholder="not set" value={fares[c.slug]} onChange={(e) => setFares({ ...fares, [c.slug]: e.target.value })} /></td>
      ))}
      <td>
        <button className="btn btn-dark" style={{ minHeight: 38 }} onClick={async () => {
          const clean: Record<string, number> = {};
          for (const [k, v] of Object.entries(fares)) if (v) clean[k] = Number(v);
          try { await patch(`/api/admin/routes/${route.id}`, { fares: clean }); setMsg("Saved"); } catch (x) { setMsg((x as Error).message); }
        }}>Save</button>
        {msg && <span className="hint"> {msg}</span>}
      </td>
    </tr>
  );
}

export function LogoutButton() {
  const router = useRouter();
  return <button className="btn btn-outline" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); router.push("/admin/login"); router.refresh(); }}>Log out</button>;
}

export function LoginForm() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form className="panel" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setErr("");
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      if (r.ok) { router.push("/admin"); router.refresh(); } else { setErr((await r.json().catch(() => ({}))).error ?? "Login failed"); setBusy(false); }
    }}>
      {err && <div className="alert error" role="alert">{err}</div>}
      <div className="field"><label htmlFor="pw">Admin password</label><input id="pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
      <p><button className="btn btn-dark" disabled={busy || !pw}>Log in</button></p>
    </form>
  );
}
