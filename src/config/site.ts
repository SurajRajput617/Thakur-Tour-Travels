/**
 * Business facts. Phone numbers, email and location were taken from the owner's existing
 * website (surajrajput617.github.io/Rishu_Website). Anything marked TODO is NOT verified.
 */
export const site = {
  name: "Thakur Tour & Travels",
  shortName: "Thakur Travels",
  tagline: "Cab service in Himachal Pradesh",
  description:
    "Book a cab in Himachal Pradesh: local, outstation, one-way, round-trip and airport taxi service with Ertiga, Bolero and Alto.",
  phones: ["+917876069892", "+918628825980"],
  email: "thakurrohitkumar2001@gmail.com",
  locality: "Shahtalai",
  region: "Himachal Pradesh",
  country: "IN",
  // TODO(owner): add full postal address + Google Maps link when available.
  mapUrl: "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Digits only, international format. Provided via .env - never hardcoded.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
};

export function formatPhone(p: string) {
  const d = p.replace(/\D/g, "").slice(-10);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/fleet", label: "Fleet" },
  { href: "/services", label: "Services" },
  { href: "/routes", label: "Routes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
