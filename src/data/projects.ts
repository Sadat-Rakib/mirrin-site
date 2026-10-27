// ─────────────────────────────────────────────────────────────────────────────
// MIRRIN — All Work gallery data
//
// ⚠️  SAMPLE ENTRIES: replace these with your real projects. For each project:
//     • name      — project / client name
//     • category  — one of the four gallery categories
//     • url       — live website link (opens in a new tab)
//     • image     — full website screenshot (recommend ~1600×1200 or taller)
//     • video     — optional screen recording (mp4/webm) that plays on hover
//     • blurb     — one-line description shown on the card
// ─────────────────────────────────────────────────────────────────────────────

export const CATEGORIES = ["All", "Motion/3D", "Websites", "Apps", "UI/UX"] as const;

export type Category = Exclude<(typeof CATEGORIES)[number], "All">;

export interface Project {
  id: string;
  name: string;
  category: Category;
  url: string;
  image: string;
  video?: string;
  blurb: string;
  /** Tall cards add rhythm to the masonry grid. */
  tall?: boolean;
}

// Shared placeholder artwork for entries that don't have a real screenshot yet.
const IMG = "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/render/image/public/assets/assets/2e815afb-cac1-4c01-90e1-cf3810246e35/generations";

export const PROJECTS: Project[] = [
  {
    id: "kiln-cold-brew",
    name: "Kiln Cold Brew",
    category: "Motion/3D",
    url: "",
    image: `${IMG}/063a6d4d-bd14-4ebb-b96b-967b9ff28b26/original.png?width=1280&quality=80`,
    blurb: "3D product world and launch visuals for a small-batch roaster.",
  },
  {
    id: "nimbus-bank",
    name: "Nimbus Bank",
    category: "Apps",
    url: "",
    image: `${IMG}/77bc58f4-a83d-439a-81f1-c6f20029fd65/original.png?width=1280&quality=80`,
    blurb: "Mobile banking app with a soft 3D character system.",
    tall: true,
  },
  {
    id: "mochi-mochi",
    name: "Mochi Mochi",
    category: "Websites",
    url: "",
    image: `${IMG}/20b77457-e7e2-43f2-b733-f5b61e648ac7/original.png?width=1280&quality=80`,
    blurb: "Playful e-commerce experience for a dessert brand.",
  },
  {
    id: "solstice-honey",
    name: "Solstice Honey",
    category: "UI/UX",
    url: "",
    image: `${IMG}/0e5208c4-0d05-4d9d-b89c-f430e6bf2bd8/original.png?width=1280&quality=80`,
    blurb: "Brand site and shopping flow for a single-valley honey.",
    tall: true,
  },
  {
    id: "sample-05",
    name: "Studio Portfolio",
    category: "Websites",
    url: "",
    image: "",
    blurb: "Interactive portfolio with WebGL scroll scenes.",
  },
  {
    id: "sample-06",
    name: "Orbit Dashboard",
    category: "UI/UX",
    url: "",
    image: "",
    blurb: "Analytics dashboard design system, dark and light.",
  },
  {
    id: "sample-07",
    name: "Loop Identity",
    category: "Motion/3D",
    url: "",
    image: "",
    blurb: "Kinetic logo loops and social motion toolkit.",
    tall: true,
  },
  {
    id: "sample-08",
    name: "Field Ops App",
    category: "Apps",
    url: "",
    image: "",
    blurb: "Offline-first field service app for small crews.",
  },
  {
    id: "sample-09",
    name: "Northwind Store",
    category: "Websites",
    url: "",
    image: "",
    blurb: "Headless storefront with sub-second page loads.",
    tall: true,
  },
  {
    id: "sample-10",
    name: "Pulse Landing",
    category: "UI/UX",
    url: "",
    image: "",
    blurb: "SaaS landing page and onboarding flow.",
  },
  {
    id: "sample-11",
    name: "Clay Configurator",
    category: "Motion/3D",
    url: "",
    image: "",
    blurb: "Real-time 3D product configurator for the web.",
  },
  {
    id: "sample-12",
    name: "Ledger AI",
    category: "Apps",
    url: "",
    image: "",
    blurb: "AI bookkeeping assistant with human-in-the-loop review.",
    tall: true,
  },
];
