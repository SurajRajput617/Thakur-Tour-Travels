export type Service = {
  slug: string; title: string; short: string; tripType: "ONE_WAY" | "ROUND_TRIP" | "LOCAL" | "AIRPORT";
  meta: string; paragraphs: string[]; points: string[];
};

export const services: Service[] = [
  {
    slug: "local-taxi", title: "Local Taxi Service", tripType: "LOCAL",
    short: "Cabs for travel within your town and nearby areas.",
    meta: "Local taxi service in Himachal Pradesh. Book a cab for in-town travel with Thakur Tour & Travels.",
    paragraphs: ["Need a car for errands, visits or a day around town? Tell us where and when, and we will confirm the vehicle and fare."],
    points: ["Pickup from your address", "Choose Alto, Ertiga or Bolero", "Fare confirmed before the trip"],
  },
  {
    slug: "outstation-taxi", title: "Outstation Taxi", tripType: "ROUND_TRIP",
    short: "Trips to hill stations and other cities, one way or return.",
    meta: "Outstation taxi from Himachal Pradesh to Shimla, Manali, Leh, Kaza and more. Book online or on WhatsApp.",
    paragraphs: ["Outstation travel covers trips to destinations such as Shimla, Manali, Leh, Rohtang Pass and Kaza, and to nearby cities like Delhi and Chandigarh.", "Mountain roads change with weather and season, so share your plan and we will confirm what is practical."],
    points: ["Hill-station and long-distance routes", "One-way and return options", "Vehicle suited to the road"],
  },
  {
    slug: "one-way-taxi", title: "One Way Taxi", tripType: "ONE_WAY",
    short: "Pay for a single direction instead of a return trip.",
    meta: "One-way taxi in Himachal Pradesh. Book a cab for a single direction journey with Thakur Tour & Travels.",
    paragraphs: ["Travelling only one way? Book a drop to your destination. Where a verified route fare exists, you will see the estimate while booking."],
    points: ["Single-direction booking", "Estimate shown when a route fare is set", "Confirmation with booking reference"],
  },
  {
    slug: "round-trip-taxi", title: "Round Trip Taxi", tripType: "ROUND_TRIP",
    short: "Go and come back with the same cab and driver.",
    meta: "Round trip taxi in Himachal Pradesh for family trips and holidays. Request a quote online.",
    paragraphs: ["Choose your pickup, destination and return date. Round-trip fares depend on days and distance, so our team confirms the fare after your request."],
    points: ["Pickup and return date in one booking", "Fare confirmed by our team", "Good for family trips and tours"],
  },
  {
    slug: "airport-transfers", title: "Airport Transfers", tripType: "AIRPORT",
    short: "Planned pickup and drop for Chandigarh Airport.",
    meta: "Airport taxi transfers for Chandigarh Airport from Himachal Pradesh. Book a pickup or drop online.",
    paragraphs: ["Give us your flight time and we will plan the pickup or drop around it. Add your flight number in the special instructions."],
    points: ["Pickup or drop planned around your flight", "Share flight details in instructions", "Confirmation before travel"],
  },
];
