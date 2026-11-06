export type RouteSeed = { slug: string; fromCity: string; toCity: string; blurb: string };

/** Destinations come from the "Top sights" list on the owner's current website. VERIFY pickup points and durations. */
export const routesSeed: RouteSeed[] = [
  { slug: "shahtalai-to-shimla", fromCity: "Shahtalai", toCity: "Shimla", blurb: "The state capital and hill station known for The Ridge, Mall Road and colonial-era architecture." },
  { slug: "shahtalai-to-manali", fromCity: "Shahtalai", toCity: "Manali", blurb: "Hidimba Devi Temple, Solang Valley, Old Manali and Jogini Falls are the usual stops." },
  { slug: "shahtalai-to-leh", fromCity: "Shahtalai", toCity: "Leh", blurb: "Leh Palace and Shanti Stupa are the main sights. A long mountain journey that needs planning." },
  { slug: "shahtalai-to-rohtang-pass", fromCity: "Shahtalai", toCity: "Rohtang Pass", blurb: "A high mountain pass on the eastern end of the Pir Panjal Range." },
  { slug: "shahtalai-to-kaza", fromCity: "Shahtalai", toCity: "Kaza", blurb: "Subdivisional headquarters of the remote Spiti Valley." },
  { slug: "shahtalai-to-chandigarh-airport", fromCity: "Shahtalai", toCity: "Chandigarh Airport", blurb: "Planned airport pickup and drop." },
];
