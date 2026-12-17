// Everything Akshay has shipped, for /showcase. Lines are taken from each
// site's own title and description (checked 2026-12-17). No invented numbers.
// Screenshots: /public/showcase/<id>.jpg, 1440×900, taken from the live sites.

export type ShowTag = "products" | "3d" | "health" | "games" | "sites";

export const SHOW_TAGS: { id: ShowTag | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "products", label: "Products" },
  { id: "3d", label: "3D worlds" },
  { id: "health", label: "Health" },
  { id: "games", label: "Games" },
  { id: "sites", label: "Brand sites" },
];

export type ShowStatus = "Live" | "Prototype" | "Coming soon" | "Client";

/** Badge colours per status (Tailwind classes). Shared by the reel and the grid. */
export const STATUS_STYLE: Record<ShowStatus, string> = {
  Live: "bg-[#e7f8ee] text-[#16794a]",
  Prototype: "bg-[#e9ecff] text-[#3446c9]",
  "Coming soon": "bg-sun-soft text-[#8a6400]",
  Client: "bg-canvas-shade text-ink",
};

export interface ShowItem {
  id: string;
  title: string;
  /** One short line: what it is. */
  kind: string;
  /** What it does, in plain words. */
  line: string;
  /** Up to three facts from the site itself. */
  facts?: string[];
  url: string;
  domain: string;
  tags: ShowTag[];
  status: ShowStatus;
  /** Dark screenshots get a dark frame so the edge does not glare. */
  dark?: boolean;
  /** Slug of the case study at /work/<slug>, when there is one. */
  caseStudy?: string;
}

export const showcase: ShowItem[] = [
  {
    id: "rajkot",
    title: "Rajkot 3D · Live",
    kind: "A whole city, in the browser",
    line: "Explore Rajkot, Gujarat in 3D with live traffic, BRTS buses, temples and flyovers. Search any shop, society or address.",
    facts: ["1,15,019 buildings", "Live traffic", "Built from open map data"],
    url: "https://rajkot-ebon.vercel.app",
    domain: "rajkot-ebon.vercel.app",
    tags: ["3d"],
    status: "Live",
  },
  {
    id: "septemberr",
    title: "Septemberr",
    kind: "Medical bill checker",
    line: "Reads your hospital bill and insurance EOB, finds what you don't owe, and gives you the letter and the words to fix it. Or makes the calls for you.",
    facts: ["Free to check", "Read in your browser", "Private, encrypted"],
    url: "https://septemberr.health",
    domain: "septemberr.health",
    tags: ["products", "health"],
    status: "Live",
  },
  {
    id: "neuroatlas",
    title: "NeuroAtlas",
    kind: "Interactive 3D brain",
    line: "Zoom from lobes and deep nuclei down to neurons, synapses and ion channels. Switch on Alzheimer's, Parkinson's or a stroke and see what changes at every scale.",
    facts: ["5 zoom levels", "Disease simulations"],
    url: "https://neuroatlas-topaz.vercel.app",
    caseStudy: "neuroatlas",
    domain: "neuroatlas-topaz.vercel.app",
    tags: ["3d", "health"],
    status: "Live",
    dark: true,
  },
  {
    id: "eye",
    title: "Eye Atlas",
    kind: "Interactive 3D eye",
    line: "Orbit the human eye, take it apart, cut it in half, and see what goes wrong in each structure.",
    facts: ["29 parts", "95 conditions"],
    url: "https://eye-anatomy-delta.vercel.app",
    caseStudy: "eye-anatomy",
    domain: "eye-anatomy-delta.vercel.app",
    tags: ["3d", "health"],
    status: "Live",
    dark: true,
  },
  {
    id: "truelabel",
    title: "TrueLabel",
    kind: "Food label scanner for India",
    line: "Scan the barcode on any packet to see maida, palm oil, added sugar, MSG and trans fat in simple words, then find a healthier swap.",
    facts: ["1 lakh+ users", "Free", "PDF health report"],
    url: "https://truelabel-flame.vercel.app",
    domain: "truelabel-flame.vercel.app",
    tags: ["products", "health"],
    status: "Live",
  },
  {
    id: "gymdash",
    title: "GymDash",
    kind: "One platform for the whole gym",
    line: "Check-ins, member payments, trainer requests, an exercise library and an AI coach. Owners, managers, trainers and members each get their own dashboard.",
    facts: ["4 roles", "AI coach"],
    url: "https://gymdash-iota.vercel.app",
    domain: "gymdash-iota.vercel.app",
    tags: ["products"],
    status: "Prototype",
    dark: true,
  },
  {
    id: "tapri",
    title: "Deluxe Shop",
    kind: "A pan tapri simulator",
    line: "Brew chai, serve customers before they lose their temper, buy stock at the mandi and upgrade your tapri before the rent breaks you.",
    facts: ["3D game", "Plays in the browser"],
    url: "https://deluxe-tapri.vercel.app",
    domain: "deluxe-tapri.vercel.app",
    tags: ["games", "3d"],
    status: "Live",
  },
  {
    id: "poke",
    title: "Poké Card Battle",
    kind: "A fast card battle game",
    line: "Draw 5 random cards, battle the CPU or your friends on a surprise stat, take your rival's cards, trade and level up.",
    facts: ["1,000+ Pokémon", "Leaderboard"],
    url: "https://poke-card-battle.vercel.app",
    domain: "poke-card-battle.vercel.app",
    tags: ["games"],
    status: "Live",
  },
  {
    id: "tint",
    title: "Tint",
    kind: "Camera colour picker",
    line: "Point your camera at anything. Tint catches its colour and gives you the hex, a name and the palette around it.",
    facts: ["No sign-up", "Nothing leaves your device"],
    url: "https://tint-picker.vercel.app",
    domain: "tint-picker.vercel.app",
    tags: ["products"],
    status: "Live",
  },
  {
    id: "urjournal",
    title: "urjournal",
    kind: "Your year, in squares",
    line: "A colourful year-in-pixels journal. Make a grid for anything, from moods and habits to workouts, colour one square a day and share it with your people.",
    facts: ["Streaks and badges", "As many grids as you want"],
    url: "https://ur-journal.vercel.app",
    domain: "ur-journal.vercel.app",
    tags: ["products"],
    status: "Live",
  },
  {
    id: "ashwastika",
    title: "Ashwastika Design Studio",
    kind: "Website for a Rajkot design studio",
    line: "Brand identity, logo and packaging design for 22 industries. A site that sells the studio's 1,500+ projects at first glance.",
    facts: ["Client work", "ISO 9001:2015 studio"],
    url: "https://ashwastikadesign.studio",
    domain: "ashwastikadesign.studio",
    tags: ["sites"],
    status: "Client",
  },
  {
    id: "hippies",
    title: "2hippies",
    kind: "A social media team for small brands",
    line: "Strategy, Reels scripts, edits, captions, posting and analytics for small brands and creators. Built with AI, finished by a human.",
    url: "https://2hippies.vercel.app",
    domain: "2hippies.vercel.app",
    tags: ["sites"],
    status: "Live",
    dark: true,
  },
  {
    id: "foodcomplaints",
    title: "Food Complaints India",
    kind: "Public registry for food safety",
    line: "Report and discover food safety complaints across India, so when one person finds a problem, everyone gets the chance to know.",
    facts: ["Public by design"],
    url: "https://food-complaints-india.vercel.app",
    domain: "food-complaints-india.vercel.app",
    tags: ["products", "health"],
    status: "Live",
  },
  {
    id: "skulinary",
    title: "SKUlinary",
    kind: "SKU and loss analytics for food brands",
    line: "Finds every leak in an Indian food supply chain, from expiry and stockouts to discounts and returns, puts a rupee value on it, and shows how to fix it.",
    facts: ["Made for India"],
    url: "https://skulinary.vercel.app",
    domain: "skulinary.vercel.app",
    tags: ["products"],
    status: "Coming soon",
    dark: true,
  },
];
