import { site } from "@/config/site";
import { tripLabels, type TripTypeValue } from "./validation";

export type WaBooking = {
  reference?: string; tripType: TripTypeValue; pickup: string; drop?: string | null; pickupAt: string;
  returnAt?: string | null; car: string; passengers: number; name: string; estimate?: string | null; notes?: string | null;
};

/** Official wa.me format. Returns null when no WhatsApp number is configured. */
export function whatsappLink(b: WaBooking): string | null {
  if (!site.whatsapp) return null;
  const lines = [
    "Hello, I want to book a cab.",
    b.reference && `Booking reference: ${b.reference}`,
    `Name: ${b.name}`,
    `Trip: ${tripLabels[b.tripType]}`,
    `Pickup: ${b.pickup}`,
    b.drop && `Drop: ${b.drop}`,
    `Pickup time: ${b.pickupAt}`,
    b.returnAt && `Return: ${b.returnAt}`,
    `Vehicle: ${b.car}`,
    `Passengers: ${b.passengers}`,
    b.estimate && `Estimated fare: ${b.estimate}`,
    b.notes && `Notes: ${b.notes}`,
  ].filter(Boolean);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function generalWhatsappLink(text = "I want to book a taxi") {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
}
