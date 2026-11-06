export type CarSeed = {
  slug: string; name: string; category: string; seats: number; luggage: string; hasAC: boolean;
  description: string; imageUrl: string; imageAlt: string; baseFare: number | null; sortOrder: number;
};

/**
 * Fleet = the three vehicles listed on the owner's current website.
 * VERIFY: seats (passengers, excluding driver) and luggage are reasonable defaults, not owner-confirmed.
 * baseFare stays null until the owner confirms a starting fare (editable later in /admin).
 * Put licensed photos at the imageUrl paths (see public/images/fleet/README.txt).
 */
export const fleetSeed: CarSeed[] = [
  {
    slug: "maruti-ertiga", name: "Maruti Ertiga", category: "MPV", seats: 6, luggage: "3-4 bags", hasAC: true,
    description: "Three-row MPV with a 2+3+2 seating layout. Suited to families and small groups on hill routes.",
    imageUrl: "/images/fleet/maruti-ertiga.jpg", imageAlt: "Maruti Suzuki Ertiga MPV", baseFare: null, sortOrder: 1,
  },
  {
    slug: "mahindra-bolero", name: "Mahindra Bolero", category: "SUV", seats: 6, luggage: "3-4 bags", hasAC: true,
    description: "Diesel SUV with higher ground clearance, a practical choice for rough or steep mountain roads.",
    imageUrl: "/images/fleet/mahindra-bolero.jpg", imageAlt: "Mahindra Bolero SUV", baseFare: null, sortOrder: 2,
  },
  {
    slug: "maruti-alto", name: "Maruti Alto", category: "Hatchback", seats: 4, luggage: "1-2 bags", hasAC: true,
    description: "Compact hatchback for solo travellers and couples on short or local trips.",
    imageUrl: "/images/fleet/maruti-alto.jpg", imageAlt: "Maruti Suzuki Alto hatchback", baseFare: null, sortOrder: 3,
  },
];
