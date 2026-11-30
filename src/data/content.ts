import { IMG } from "../assets/images";

/* ─────────────────────────── The eight paragraphs ─────────────────────────── */

export const PASSAGE: string[] = [
  "The dragon stood in a stone bowl where a dry wash spread out into a flat gravel terrace, and the first sound it made was not a roar but a breath — a long draw that lifted the plated scales on its chest one after another, from the belly upward, like roof tiles in wind.",
  "It was bronze, but not an even bronze. Along the spine and the shoulder blades the metal was worn to a warm yellow sheen, as if hands had smoothed it for years; in the groin, under the jaw, between the fingers of the wing and in the folds at the root of the tail, the colour sank into a dark, almost blackened green where dust and old oxide had gathered. Across the flanks, where the hide stretched over the ribs, a close lattice of scales came through, each the size of a fingernail, and in the sun it gave no shine but a dull, broken glitter, like an old coin.",
  "The neck rose out of the shoulders not as a pipe but as a long arc: first back and up, then breaking forward into the skull, and along that bend the hide gathered into transverse folds that stayed visible even in shadow. A crest of flat blades ran down the top of the neck, tallest over the shoulder blades, shrinking toward the head. The throat and the whole underside — from chin through chest and belly to the very tip of the tail — were paved with cream plates, each one overlapping the next and leaving a thin dark shadow along its edge.",
  "The head rode high, well above the line of the back, and was turned half away, so that both the profile and one eye were visible. The skull was long, with a wide cheek and a heavy brow; the muzzle narrowed toward the nose in two planes at once, which made it look carved rather than stretched. The jaws were parted in a snarl: the upper lip drawn back off the gum, and the teeth set in it each in its own place — long canines at the front, shorter toward the hinge — and between them, deeper in, a wet red cavity and a tongue. Steam came from the nostrils, which were sunk into the muzzle with a thin raised rim. The eye was amber, with a vertical slit and a wet highlight in the corner, and the sky was held in it. Above the eye, from beneath the horns, two thick horns swept back toward the nape; at the skull they spread wide and sank into the bone, then ran in rings like an old ram’s horn, thinning toward the tip. A second pair, short, jutted lower and outward. Small spikes stood along the jaw, following the tooth line.",
  "The wings were raised and spread so wide they passed the edges of the terrace. A bone ran from shoulder to elbow, elbow to wrist, and at the wrist stood a hooked claw; beyond it four long fingers opened, thickened at the joints, with membrane stretched between them — thin, dark red, veined with brown lines that branched from the wrist toward the free edge. Where the sun was going down, the membrane glowed through, and the folds radiating from the wrist showed as bands of darker and lighter skin. The free edge between the fingertips sagged inward, so the whole outline of the wing was not straight but toothed. At the body the membrane did not fasten at a single point: it ran into the flank along a long line, following the curve of the ribs.",
  "The forelegs were thinner and straighter, almost columns, set close together under the heavy chest. The hind legs were another thing entirely: the thigh heavy with muscle, the knee carried forward, the hock set high and swept back, and from it a long metatarsus ran down to the ground. The toes were splayed, the claws dark and curved, and two of them had gone into the gravel, pushing the small stones aside.",
  "The tail went back and to one side, thick where it left the hips, where the plates were still visible, and tapering steadily; over its last third a fin grew out of it — a ridge at first, then a broad blade with thin edges that let the light through.",
  "Wind moved along the floor of the bowl and touched the membrane, and the membrane answered with a fine tremor. The dragon shifted one forefoot and the gravel grated dryly under the claws. Dust lifted a little and hung in the slanting light. Around it lay boulders worn smooth by sand, and small stones, and beyond them the flat tables of rock in haze, and the sky was grey-white with one hot patch above the horizon, and the dragon’s shadow went sideways and was long, the way it is toward evening.",
];

export const WORD_COUNT = PASSAGE.join(" ")
  .split(/\s+/)
  .filter((w) => /[A-Za-z]/.test(w)).length;

export const READ_MINUTES = Math.max(1, Math.round(WORD_COUNT / 230));

/** Margin notes: how each paragraph became metal. `target` is an anatomy id or a section anchor. */
export const MARGIN_NOTES: { note: string; target: string; cta: string }[] = [
  { note: "Sixty-four chest plates, modelled mid-lift. The breath, held in bronze.", target: "breath", cta: "See the chest" },
  { note: "Eleven torch-patina layers. Spine burnished by hand for thirty hours. Scales satin-finished, never polished.", target: "patina", cta: "See the patina" },
  { note: "Neck poured as one arc — no seam breaks the folds. Twenty-three crest blades.", target: "neck", cta: "See the neck" },
  { note: "Forty-six teeth, each in its own socket. Hand-blown amber eye. Thirty-one rings per horn.", target: "head", cta: "See the head" },
  { note: "Translucent membrane, veined in brown by hand and tensioned so a draught makes it tremble.", target: "wings", cta: "See the wings" },
  { note: "Two claws set deep into gravel gathered from the wash itself.", target: "claws", cta: "See the stance" },
  { note: "Fin feathered to 1.2 mm — always the first edge to glow.", target: "tail", cta: "See the fin" },
  { note: "Finished to face west. The shadow arrives at about six.", target: "#west", cta: "Drag the sun" },
];

/* ─────────────────────────── Anatomy ─────────────────────────── */

export interface Part {
  id: string;
  name: string;
  label: string;
  /** position on the hero frame, in percent */
  x: number;
  y: number;
  quote: string;
  craft: string;
  specs: string[];
}

export const PARTS: Part[] = [
  {
    id: "head",
    name: "The Snarl",
    label: "Skull & jaws",
    x: 46.2,
    y: 29.6,
    quote: "the muzzle narrowed toward the nose in two planes at once, which made it look carved rather than stretched.",
    craft:
      "Carved, never stretched: the skull is cut in two planes from a single block of wax. Each of the forty-six teeth is cast on its own and set in its own socket — long canines at the front, shorter toward the hinge. The mouth is fired vitreous enamel, wet red.",
    specs: ["46 individually set teeth", "Fired enamel mouth", "Raised-rim nostrils"],
  },
  {
    id: "eye",
    name: "The Eye",
    label: "Amber glass",
    x: 49.3,
    y: 20.8,
    quote: "The eye was amber, with a vertical slit and a wet highlight in the corner, and the sky was held in it.",
    craft:
      "Hand-blown in two layers of amber glass over a silvered back, so it gathers whatever sky you give it. A clear dome is fused on last — that is the wet highlight in the corner.",
    specs: ["Hand-blown glass", "Silvered back", "Fused clear dome"],
  },
  {
    id: "horns",
    name: "The Horns",
    label: "Ram rings",
    x: 57.4,
    y: 9.6,
    quote: "at the skull they spread wide and sank into the bone, then ran in rings like an old ram’s horn, thinning toward the tip.",
    craft:
      "Thirty-one rings on each major horn, chased by hand and darkened in every recess so they read in shadow. The short second pair is cast solid and set lower, jutting outward.",
    specs: ["31 rings per horn", "Two pairs", "Solid-cast tips"],
  },
  {
    id: "neck",
    name: "The Arc",
    label: "Neck & crest",
    x: 61.6,
    y: 25.4,
    quote: "The neck rose out of the shoulders not as a pipe but as a long arc … the hide gathered into transverse folds that stayed visible even in shadow.",
    craft:
      "The neck is poured as a single piece so no seam ever interrupts the folds. Twenty-three flat crest blades step down from the shoulder blades to the skull, each six percent smaller than the one before.",
    specs: ["Single-pour arc", "23 graduated blades", "Folds cut 3 mm deep"],
  },
  {
    id: "breath",
    name: "The Breath",
    label: "Chest plates",
    x: 56.4,
    y: 47.6,
    quote: "a long draw that lifted the plated scales on its chest one after another, from the belly upward, like roof tiles in wind.",
    craft:
      "Sixty-four cream plates, each raised a fraction more than the one below, so the breath reads from the belly upward. Bismuth-white patina, every edge shadowed by hand. Studio and Monument casts can exhale, too — a silent vapour module, optional.",
    specs: ["64 keyed plates", "Bismuth-white patina", "Optional breath module"],
  },
  {
    id: "patina",
    name: "Uneven Bronze",
    label: "Spine & shoulders",
    x: 65.3,
    y: 43.8,
    quote: "Along the spine and the shoulder blades the metal was worn to a warm yellow sheen, as if hands had smoothed it for years.",
    craft:
      "Eleven layers by torch — ferric, then cupric nitrate, then a liver-of-sulphur black left to settle in the groin, under the jaw and at the root of the tail. Then the spine is burnished back by hand for thirty hours.",
    specs: ["11 patina layers", "30 h hand burnish", "Microcrystalline wax seal"],
  },
  {
    id: "scales",
    name: "The Lattice",
    label: "Flank scales",
    x: 73,
    y: 58.6,
    quote: "a close lattice of scales came through, each the size of a fingernail, and in the sun it gave no shine but a dull, broken glitter, like an old coin.",
    craft:
      "Every one of the 41,000 scales is re-chased by hand after the pour, then satin-finished — never polished — so it glitters like an old coin instead of gleaming like a new one.",
    specs: ["41,000 scales", "Satin finish", "Hand-chased"],
  },
  {
    id: "wings",
    name: "The Membrane",
    label: "Wings",
    x: 84,
    y: 30,
    quote: "Where the sun was going down, the membrane glowed through, and the folds radiating from the wrist showed as bands of darker and lighter skin.",
    craft:
      "Poured in pigmented, UV-stable resin — 1.8 mm at the free edge — veined in brown by hand, and tensioned between bronze fingers that thicken at every joint. A draught makes it tremble. Low sun makes it glow.",
    specs: ["Translucent membrane", "Hand-veined", "Toothed free edge"],
  },
  {
    id: "claws",
    name: "The Stance",
    label: "Hind feet",
    x: 77.4,
    y: 77.6,
    quote: "The toes were splayed, the claws dark and curved, and two of them had gone into the gravel, pushing the small stones aside.",
    craft:
      "Thigh heavy, knee forward, hock high and swept back. The claws take a selective black patina and two of them are set deep into wash gravel, bonded to a hand-carved basalt bowl.",
    specs: ["Digitigrade hind legs", "Blackened claws", "Basalt bowl base"],
  },
  {
    id: "tail",
    name: "The Fin",
    label: "Tail",
    x: 40.8,
    y: 69.2,
    quote: "over its last third a fin grew out of it — a ridge at first, then a broad blade with thin edges that let the light through.",
    craft:
      "The fin begins as a bronze ridge and becomes membrane over the last third of the tail, feathered to 1.2 mm so its edge lights up before anything else does.",
    specs: ["Bronze-to-membrane", "1.2 mm edge", "Plates to the tip"],
  },
];

/* ─────────────────────────── Editions ─────────────────────────── */

export type EditionId = "maquette" | "studio" | "monument";

export interface Edition {
  id: EditionId;
  name: string;
  scale: string;
  tagline: string;
  image: string;
  imagePos: string;
  heightCm: number;
  wingspanCm: number;
  weightKg: number;
  editionSize: number;
  reserved: number;
  price: number | null;
  priceLabel: string;
  deposit: number | null;
  depositLabel: string;
  monthly: number | null;
  leadTime: string;
  features: string[];
  badge?: string;
  cta: string;
}

export const EDITIONS: Edition[] = [
  {
    id: "maquette",
    name: "Maquette",
    scale: "1 : 16",
    tagline: "For the desk that faces west.",
    image: IMG.maquette,
    imagePos: "50% 50%",
    heightCm: 34,
    wingspanCm: 61,
    weightKg: 7.2,
    editionSize: 300,
    reserved: 212,
    price: 3200,
    priceLabel: "$3,200",
    deposit: 500,
    depositLabel: "$500 refundable deposit",
    monthly: 225,
    leadTime: "10–12 weeks",
    features: [
      "Every one of the 41,000 scales, at 1 : 16",
      "Hand-blown amber glass eye",
      "Carved basalt bowl with wash gravel",
      "30-day home return",
    ],
    cta: "Reserve a Maquette",
  },
  {
    id: "studio",
    name: "Studio",
    scale: "1 : 6",
    tagline: "For the room people stop in.",
    image: IMG.studio,
    imagePos: "50% 22%",
    heightCm: 90,
    wingspanCm: 162,
    weightKg: 54,
    editionSize: 60,
    reserved: 47,
    price: 18500,
    priceLabel: "$18,500",
    deposit: 2500,
    depositLabel: "$2,500 refundable deposit",
    monthly: 1334,
    leadTime: "16–20 weeks",
    features: [
      "Optional silent breath module",
      "Membranes tensioned to tremble in a draught",
      "Limestone or basalt plinth",
      "White-glove installation included",
    ],
    badge: "Most collected",
    cta: "Reserve a Studio",
  },
  {
    id: "monument",
    name: "Monument",
    scale: "1 : 1",
    tagline: "For a courtyard, a wash, a horizon.",
    image: IMG.monument,
    imagePos: "68% 50%",
    heightCm: 540,
    wingspanCm: 970,
    weightKg: 2800,
    editionSize: 7,
    reserved: 4,
    price: null,
    priceLabel: "From $680,000",
    deposit: null,
    depositLabel: "By private consultation",
    monthly: null,
    leadTime: "12–14 months",
    features: [
      "Integrated, plumbed breath module",
      "Site survey & engineered footing",
      "Outdoor-rated patina and membrane",
      "Annual on-site patina care, for life",
    ],
    cta: "Request a consultation",
  },
];

/* ─────────────────────────── Process ─────────────────────────── */

export const PROCESS: { title: string; meta: string; body: string; image: string; pos?: string }[] = [
  {
    title: "The Page",
    meta: `${WORD_COUNT} words`,
    body: "Eight paragraphs, pinned above the bench and read aloud on every morning of the build. If the text didn’t ask for it, we didn’t cast it.",
    image: IMG.hero,
    pos: "62% 50%",
  },
  {
    title: "The Wax",
    meta: "1,400 hours",
    body: "The master is carved directly in microcrystalline wax: the muzzle cut in two planes, the neck never segmented. Then it is scanned at twenty microns, so every edition keeps every scale.",
    image: IMG.head,
  },
  {
    title: "The Pour",
    meta: "1,150 °C",
    body: "Fourteen dips of ceramic shell. The wax is melted out — lost — and silicon bronze goes in at 1,150 °C. The method is five thousand years old and still the right one.",
    image: IMG.foundry,
  },
  {
    title: "The Chase",
    meta: "41,000 scales",
    body: "Every scale is re-cut by hand after the pour, then satin-finished. Never polished: it should glitter like an old coin, not gleam like a new one.",
    image: IMG.scales,
  },
  {
    title: "The Patina",
    meta: "11 layers · 30 h",
    body: "Eleven layers by torch. Green is left to settle wherever dust would gather; then the spine is burnished by hand until it looks as if hands had smoothed it for years.",
    image: IMG.claws,
  },
  {
    title: "Glass & Membrane",
    meta: "1.8 mm edge",
    body: "Amber eyes blown in two layers over silver. Membranes poured, veined in brown by hand and tensioned last, so they answer the wind with a fine tremor.",
    image: IMG.wing,
  },
  {
    title: "The Bowl",
    meta: "Basalt · wash gravel",
    body: "A basalt bowl carved by hand, with a terrace of gravel gathered from the wash. Two claws go in deep; the small stones are pushed aside.",
    image: IMG.maquette,
  },
  {
    title: "The Ledger",
    meta: "Signed · numbered",
    body: "Each cast is signed, numbered, photographed facing west at sunset, entered in the foundry ledger, and crated with its certificate, its page and a pouch of gravel.",
    image: IMG.studio,
    pos: "50% 30%",
  },
];

/* ─────────────────────────── Social proof ─────────────────────────── */

export const PRESS = [
  { name: "The Foundry Review", cls: "font-serif italic text-xl tracking-tight" },
  { name: "OBJET", cls: "font-sans font-semibold tracking-[0.45em] text-sm" },
  { name: "Meridian", cls: "font-serif text-2xl font-medium tracking-tight" },
  { name: "COLLECTED", cls: "font-mono text-xs tracking-[0.3em]" },
  { name: "Atlas & Ash", cls: "font-serif italic text-xl font-light" },
  { name: "SALT QUARTERLY", cls: "font-sans font-bold text-xs tracking-[0.25em]" },
];

export const TESTIMONIALS = [
  {
    quote: "It sits on my desk facing west. Around six the wings light up and I stop working. Every single day.",
    name: "Inês Robalo",
    place: "Lisbon",
    edition: "Maquette",
    cast: "041 / 300",
  },
  {
    quote: "Guests ask whether it’s breathing. I’ve stopped correcting them.",
    name: "Kenji Arata",
    place: "Kyoto",
    edition: "Studio",
    cast: "012 / 60",
  },
  {
    quote: "Yellow where you’d touch it, green where you wouldn’t. Within a week I had started touching it.",
    name: "Hal Brennan",
    place: "Edinburgh",
    edition: "Maquette",
    cast: "188 / 300",
  },
  {
    quote: "When the wind comes up the wash, the membranes shiver. The coyotes give it a very wide berth.",
    name: "Maya & Dayo Okafor",
    place: "High desert, Arizona",
    edition: "Monument",
    cast: "3 / 7",
  },
  {
    quote: "The crate came with a sealed letter, a ledger page and a little bag of gravel from the wash. I cried a bit, honestly.",
    name: "Sofia Lindqvist",
    place: "Stockholm",
    edition: "Studio",
    cast: "027 / 60",
  },
  {
    quote: "Twenty years collecting bronzes. I have never seen teeth set like this — each one, truly, in its own place.",
    name: "Arjun Mehta",
    place: "Singapore",
    edition: "Maquette",
    cast: "203 / 300",
  },
];

/* ─────────────────────────── Trust ─────────────────────────── */

export const GUARANTEES = [
  {
    icon: "shield",
    title: "Refundable until the pour",
    body: "Change your mind any time before your cast enters the shell. Your full deposit comes back — no forms, no questions.",
  },
  {
    icon: "pen",
    title: "Signed, numbered, ledgered",
    body: "A certificate of authenticity, a page in the foundry ledger, and an NFC seal set into the base.",
  },
  {
    icon: "truck",
    title: "White-glove delivery, free",
    body: "Crated, insured, delivered and placed by fine-art handlers in 48 countries. Duties quoted up front.",
  },
  {
    icon: "sparkles",
    title: "Lifetime patina care",
    body: "Re-waxing and patina restoration for the life of the piece. Touching the spine is encouraged.",
  },
] as const;

export const FAQS = [
  {
    q: "Is it really bronze?",
    a: "Yes — silicon bronze, 95% copper, cast by the lost-wax method in our own foundry. The membranes and fin blades are a pigmented, UV-stable resin tensioned between bronze bones; the eyes are hand-blown glass; the base is carved basalt.",
  },
  {
    q: "When is my deposit charged, and is it really refundable?",
    a: "Reserving holds your cast number for 48 hours at no cost. If you go ahead, the deposit is fully refundable, for any reason, until your cast enters the ceramic shell — we email you 14 days before that happens. The balance is due before dispatch.",
  },
  {
    q: "Does it actually breathe?",
    a: "Studio (optional) and Monument casts carry a concealed ultrasonic module that releases a thin plume of cool vapour from the nostrils at a rhythm you choose. It is silent. The Maquette breathes the way the text does — in the modelling of its chest plates.",
  },
  {
    q: "How long until it arrives?",
    a: "Maquette: 10–12 weeks. Studio: 16–20 weeks. Monument: 12–14 months including site survey and footing. Every cast is photographed facing west at sunset before it leaves the foundry.",
  },
  {
    q: "Where should I put it?",
    a: "Facing west, if you can. The membranes and fin are translucent and come alive in low sun — a late-afternoon window is ideal. Studio and Monument patinas are sealed for outdoor use.",
  },
  {
    q: "How do I care for the patina?",
    a: "Dust with a soft brush and re-wax once a year with the kit we include. Handling the spine is encouraged — it is how the sheen was made. Lifetime patina care is free.",
  },
  {
    q: "Can I pay in instalments?",
    a: "Yes. After the deposit, Maquette and Studio balances can be split into 12 interest-free monthly payments. Monument terms are arranged during consultation.",
  },
  {
    q: "Is every cast identical?",
    a: "Every cast comes from the same wax master, but patina is laid by hand with a torch, so no two are alike — the green settles differently in every fold. Your cast’s sunset photograph is its fingerprint.",
  },
];

export const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Portugal",
  "Netherlands",
  "Sweden",
  "Switzerland",
  "Japan",
  "Singapore",
  "United Arab Emirates",
  "New Zealand",
  "Other",
];
