import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "tt_admin";

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("ADMIN_SESSION_SECRET is missing or too short");
  return s;
}
const sign = (v: string) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function createSessionValue() {
  const exp = String(Date.now() + 8 * 3600 * 1000);
  return `${exp}.${sign(exp)}`;
}

export function verifySessionValue(val?: string) {
  if (!val) return false;
  const [exp, sig] = val.split(".");
  if (!exp || !sig) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  return Number(exp) > Date.now();
}

export function isAdmin() {
  try {
    return verifySessionValue(cookies().get(ADMIN_COOKIE)?.value);
  } catch {
    return false;
  }
}

export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const h = (s: string) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(h(input), h(pw));
}
