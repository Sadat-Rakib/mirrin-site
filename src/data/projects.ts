// Live portfolio projects. Add a new entry and its /public/work assets to grow the gallery.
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

const media = (id: string) => ({ image: `/work/${id}.webp`, video: `/work/${id}.webm` });

export const PROJECTS: Project[] = [
  { id: "kaya-ryokan", name: "Kaya", category: "Motion/3D", url: "https://kaya-ryokan.pages.dev/", ...media("kaya-ryokan"), blurb: "An immersive onsen ryokan in the Onodani valley.", tall: true },
  { id: "verdant-card", name: "Verdant", category: "Websites", url: "https://verdant-card.vercel.app/", ...media("verdant-card"), blurb: "A wellbeing card in a living, cinematic world." },
  { id: "otto", name: "otto", category: "Apps", url: "https://otto-dxo.pages.dev/", ...media("otto"), blurb: "A calmer, more brilliant way to work with AI." },
  { id: "mirrin-housing", name: "NEST", category: "Motion/3D", url: "https://sadat-rakib.github.io/Mirrin-housing/", ...media("mirrin-housing"), blurb: "An architectural experience shaped around home.", tall: true },
  { id: "otale-yachts", name: "ÉTALE", category: "Websites", url: "https://otale-yachts.pages.dev/", ...media("otale-yachts"), blurb: "A quiet digital voyage for an electric yacht." },
  { id: "doh-donuts", name: "DOH!", category: "Websites", url: "https://doh-donuts.pages.dev/", ...media("doh-donuts"), blurb: "Donuts, color, and an irresistible sense of play.", tall: true },
  { id: "forma-floors", name: "FORMA", category: "Motion/3D", url: "https://forma-floors.pages.dev/", ...media("forma-floors"), blurb: "A product world for floors, finished." },
  { id: "elytra", name: "Elytra", category: "Motion/3D", url: "https://elytra-7gl.pages.dev/", ...media("elytra"), blurb: "Gilded armor for living networks." },
  { id: "pocket-quest", name: "Pocket Quest", category: "Apps", url: "https://pocket-quest.pages.dev/", ...media("pocket-quest"), blurb: "A small game with a big adventure.", tall: true },
  { id: "rondel-one", name: "Rondel One", category: "Motion/3D", url: "https://rondel-one.pages.dev/", ...media("rondel-one"), blurb: "A walnut turntable presented in motion." },
  { id: "tandem-studio", name: "Tandem", category: "Websites", url: "https://tandem-studio-7uy.pages.dev/", ...media("tandem-studio"), blurb: "A product studio with an editorial point of view." },
  { id: "mobel", name: "MØBEL", category: "Motion/3D", url: "https://mobel.pages.dev/", ...media("mobel"), blurb: "Objects for living, staged as an interactive collection.", tall: true },
  { id: "wallow", name: "WALLOW", category: "Websites", url: "https://wallow-889.pages.dev/", ...media("wallow"), blurb: "A bright, expressive world for bath time." },
  { id: "fold-line", name: "Fold Line", category: "Websites", url: "https://fold-line.pages.dev/?walk=everest", ...media("fold-line"), blurb: "Guided treks, folded into a pocket map." },
  { id: "key-eight", name: "MSBR 2209", category: "UI/UX", url: "https://key-eight-theta.vercel.app/", ...media("key-eight"), blurb: "Every key, every detail, considered.", tall: true },
  { id: "caldo", name: "CALDO", category: "UI/UX", url: "https://caldo-omega.vercel.app/", ...media("caldo"), blurb: "Coffee that never goes cold." },
  { id: "kestrel", name: "Kestrel 65", category: "Motion/3D", url: "https://kestrel-nu-rosy.vercel.app/", ...media("kestrel"), blurb: "A mechanical keyboard, seen from every angle." },
  { id: "opxy", name: "OP-XY", category: "UI/UX", url: "https://opxy.vercel.app/", ...media("opxy"), blurb: "A portable synthesizer made for exploration.", tall: true },
  { id: "vyrn", name: "VYRN", category: "Websites", url: "https://vyrn-fashion-experience.mirsadatbinrakib01.workers.dev/", ...media("vyrn"), blurb: "Independent expression in a fashion experience." },
  { id: "visite", name: "VISITE", category: "Websites", url: "https://visite.mirsadatbinrakib01.workers.dev/", ...media("visite"), blurb: "A journey into the nature of Notosan." },
  { id: "mirrin-jackets", name: "MIRRIN Jackets", category: "Websites", url: "https://mirrin-jackets.netlify.app/", ...media("mirrin-jackets"), blurb: "A puffer, reengineered for the web.", tall: true },
];
