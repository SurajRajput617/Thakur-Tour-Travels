import { PrismaClient } from "@prisma/client";
import { fleetSeed } from "../src/data/fleet";
import { routesSeed } from "../src/data/routes";

const prisma = new PrismaClient();

async function main() {
  for (const c of fleetSeed) {
    // update: {} keeps any edits made later in /admin
    await prisma.car.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }
  for (const r of routesSeed) {
    await prisma.route.upsert({ where: { slug: r.slug }, update: {}, create: r });
  }
  console.log(`Seeded ${fleetSeed.length} vehicles and ${routesSeed.length} routes (no fares: add verified fares in /admin).`);
}

main().finally(() => prisma.$disconnect());
