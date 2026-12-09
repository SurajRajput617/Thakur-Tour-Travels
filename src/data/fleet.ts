export type CarSeed = {
  slug: string;
  name: string;
  category: string;
  seats: number;
  luggage: string;
  hasAC: boolean;
  description: string;
  imageUrl: string;
  imageAlt: string;
  baseFare: number | null;
  sortOrder: number;
};

export const fleetSeed: CarSeed[] = [
  {
    slug: "maruti-ertiga",
    name: "Maruti Ertiga",
    category: "MPV",
    seats: 6,
    luggage: "3-4 bags",
    hasAC: true,
    description: "Spacious and comfortable MPV for family trips, sightseeing and outstation journeys.",
    imageUrl: "/images/fleet/maruti-ertiga.jpg",
    imageAlt: "Maruti Suzuki Ertiga Taxi",
    baseFare: null,
    sortOrder: 1,
  },
  {
    slug: "maruti-swift-dzire",
    name: "Maruti Swift Dzire",
    category: "Sedan",
    seats: 4,
    luggage: "2-3 bags",
    hasAC: true,
    description: "Comfortable sedan for local sightseeing, airport transfers and outstation trips.",
    imageUrl: "/images/fleet/maruti-swift-dzire.webp",
    imageAlt: "Maruti Suzuki Swift Dzire Sedan",
    baseFare: null,
    sortOrder: 2,
  },
  {
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "MPV",
    seats: 7,
    luggage: "3-4 bags",
    hasAC: true,
    description: "Premium MPV offering spacious and comfortable travel for families and long-distance journeys.",
    imageUrl: "/images/fleet/toyota-innova-crysta.webp",
    imageAlt: "White Toyota Innova Crysta",
    baseFare: null,
    sortOrder: 3,
  },
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    category: "Minibus",
    seats: 12,
    luggage: "8-10 bags",
    hasAC: true,
    description: "Spacious Tempo Traveller ideal for group tours, family vacations and sightseeing trips.",
    imageUrl: "/images/fleet/tempo-traveller.jpg",
    imageAlt: "White Force Tempo Traveller",
    baseFare: null,
    sortOrder: 4,
  },
  {
    slug: "mahindra-bolero",
    name: "Mahindra Bolero",
    category: "SUV",
    seats: 6,
    luggage: "3-4 bags",
    hasAC: true,
    description: "Diesel SUV with higher ground clearance, a practical choice for rough or steep mountain roads.",
    imageUrl: "/images/fleet/mahindra-bolero.jpg",
    imageAlt: "Mahindra Bolero SUV",
    baseFare: null,
    sortOrder: 5,
  },
  {
    slug: "maruti-alto",
    name: "Maruti Alto",
    category: "Hatchback",
    seats: 4,
    luggage: "1-2 bags",
    hasAC: true,
    description: "Compact hatchback for solo travellers and couples on short or local trips.",
    imageUrl: "/images/fleet/maruti-alto.jpg",
    imageAlt: "Maruti Suzuki Alto Hatchback",
    baseFare: null,
    sortOrder: 6,
  },
];