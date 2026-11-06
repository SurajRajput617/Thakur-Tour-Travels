import { z } from "zod";

export const TRIP_TYPES = ["ONE_WAY", "ROUND_TRIP", "LOCAL", "AIRPORT"] as const;
export type TripTypeValue = (typeof TRIP_TYPES)[number];
export const tripLabels: Record<TripTypeValue, string> = {
  ONE_WAY: "One way",
  ROUND_TRIP: "Round trip",
  LOCAL: "Local",
  AIRPORT: "Airport transfer",
};

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"));

const isoDate = z.string().datetime({ message: "Choose a valid date and time" }).transform((s) => new Date(s));

export const bookingSchema = z
  .object({
    clientKey: z.string().min(8).max(64),
    tripType: z.enum(TRIP_TYPES),
    pickup: z.string().trim().min(3, "Enter the pickup location").max(200),
    drop: z.string().trim().max(200).optional(),
    pickupAt: isoDate,
    returnAt: isoDate.optional(),
    carSlug: z.string().min(1, "Choose a vehicle"),
    routeSlug: z.string().max(100).optional(),
    passengers: z.number({ invalid_type_error: "Enter the number of passengers" }).int().min(1, "At least 1 passenger").max(20),
    name: z.string().trim().min(2, "Enter your name").max(100),
    phone,
    email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
    notes: z.string().trim().max(500, "Keep instructions under 500 characters").optional(),
  })
  .superRefine((d, ctx) => {
    if (d.pickupAt.getTime() <= Date.now()) {
      ctx.addIssue({ code: "custom", path: ["pickupAt"], message: "Pickup time must be in the future" });
    }
    if (d.tripType !== "LOCAL" && !d.drop) {
      ctx.addIssue({ code: "custom", path: ["drop"], message: "Enter the drop location" });
    }
    if (d.tripType === "ROUND_TRIP") {
      if (!d.returnAt) ctx.addIssue({ code: "custom", path: ["returnAt"], message: "Choose a return date and time" });
      else if (d.returnAt.getTime() <= d.pickupAt.getTime())
        ctx.addIssue({ code: "custom", path: ["returnAt"], message: "Return must be after pickup" });
    }
  });

export type BookingInput = z.infer<typeof bookingSchema>;
