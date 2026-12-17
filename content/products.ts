import type { GarmentKind } from "@/lib/garment-svg";

export type Collection = "team" | "corporate" | "street";

export interface Product {
  id: string;
  name: string;
  /** short shouty label used on the showroom's yellow tag */
  label: string;
  kind: GarmentKind;
  color: string;
  accent?: string;
  /** starting price tag (placeholder) */
  tag: string;
  description: string;
  details: string[];
  fabric: string;
  gsm: string;
  methods: string[];
  /** service slug this product belongs to (for "Add to quote" prefill + links) */
  service: string;
  collection?: Collection;
  /**
   * Optional real photos (transparent PNG/WebP), e.g. "/garments/bone-tee-front.webp".
   * When omitted, the built-in illustration from lib/garment-svg.ts is used.
   * See /public/garments/README.md.
   */
  image?: string;
  backImage?: string;
  sideImage?: string;
}

/** The ten blanks on the hero rail. Prices are PLACEHOLDERS. */
export const railProducts: Product[] = [
  {
    id: "heavyweight-tee-bone",
    name: "Heavyweight Tee · Bone",
    label: "Heavyweight Tee",
    kind: "tee",
    color: "#EFEBE2",
    tag: "₹279",
    description: "A dense 240 GSM cotton tee that holds its shape wash after wash. Our most-printed blank.",
    details: ["240 GSM", "Regular fit", "Bio-washed"],
    fabric: "100% combed cotton, bio-washed",
    gsm: "240",
    methods: ["Screen print", "DTF", "DTG", "Embroidery"],
    service: "custom-t-shirts",
    collection: "street",
  },
  {
    id: "oversized-tee-ochre",
    name: "Oversized Tee · Ochre",
    label: "Oversized Tee",
    kind: "oversized",
    color: "#DE9C31",
    tag: "₹349",
    description: "Boxy cut, dropped shoulder, big back print energy. Built for drops and fest merch.",
    details: ["240 GSM", "Dropped shoulder", "Boxy fit"],
    fabric: "100% cotton, enzyme-washed",
    gsm: "240",
    methods: ["Screen print", "DTF", "Puff print"],
    service: "custom-t-shirts",
    collection: "street",
  },
  {
    id: "pique-polo-forest",
    name: "Piqué Polo · Forest",
    label: "Piqué Polo",
    kind: "polo",
    color: "#185B37",
    tag: "₹389",
    description: "Clean piqué knit, two-button placket, flat-knit collar. The uniform that doesn't feel like one.",
    details: ["220 GSM piqué", "Two-button placket", "Flat-knit collar"],
    fabric: "Cotton piqué",
    gsm: "220",
    methods: ["Embroidery", "DTF", "Screen print"],
    service: "custom-polos",
    collection: "corporate",
  },
  {
    id: "hoodie-heather",
    name: "Hoodie · Heather",
    label: "Fleece Hoodie",
    kind: "hoodie",
    color: "#A0A5AB",
    tag: "₹579",
    description: "Brushed-back fleece, double-layer hood, kangaroo pocket. The batch-hoodie default.",
    details: ["420 GSM fleece", "Kangaroo pocket", "Double hood"],
    fabric: "80/20 cotton-poly fleece",
    gsm: "420",
    methods: ["Embroidery", "Screen print", "DTF", "Puff print"],
    service: "hoodies-sweatshirts",
    collection: "street",
  },
  {
    id: "crewneck-lilac",
    name: "Crewneck · Lilac",
    label: "Crewneck Sweat",
    kind: "crewneck",
    color: "#CCB2E0",
    tag: "₹529",
    description: "Soft lilac crew with ribbed trims. Looks best with a raised puff print on the chest.",
    details: ["300 GSM fleece", "Ribbed trims", "Regular fit"],
    fabric: "Cotton-rich fleece",
    gsm: "300",
    methods: ["Puff print", "Embroidery", "Screen print"],
    service: "hoodies-sweatshirts",
    collection: "street",
  },
  {
    id: "zip-hoodie-black",
    name: "Zip Hoodie · Black",
    label: "Zip Hoodie",
    kind: "zip",
    color: "#1D1F22",
    tag: "₹649",
    description: "Full-zip fleece with split pockets. Crew jackets, staff layers, tour merch.",
    details: ["420 GSM fleece", "Metal zip", "Split pockets"],
    fabric: "80/20 cotton-poly fleece",
    gsm: "420",
    methods: ["Embroidery", "Screen print", "DTF"],
    service: "hoodies-sweatshirts",
    collection: "street",
  },
  {
    id: "football-jersey-cobalt",
    name: "Football Jersey · Cobalt",
    label: "Sublimated Striker Jersey",
    kind: "jersey",
    color: "#1E4FD8",
    accent: "#F5E400",
    tag: "₹449",
    description: "Edge-to-edge sublimated jersey with names and numbers. Breathable, quick-dry, fade-proof.",
    details: ["160 GSM dri-fit", "Sublimated", "Names & numbers"],
    fabric: "100% polyester micro-mesh",
    gsm: "160",
    methods: ["Sublimation", "Vinyl / HTV"],
    service: "custom-jerseys",
    collection: "team",
  },
  {
    id: "cricket-whites",
    name: "Cricket Whites",
    label: "Cricket Whites",
    kind: "cricket",
    color: "#F4F2EC",
    accent: "#1B2A4A",
    tag: "₹529",
    description: "Classic whites with navy tipping. Breathable knit for long days in the field.",
    details: ["180 GSM interlock", "Navy tipping", "Polo collar"],
    fabric: "Polyester interlock",
    gsm: "180",
    methods: ["Sublimation", "Embroidery", "Vinyl / HTV"],
    service: "custom-jerseys",
    collection: "team",
  },
  {
    id: "oxford-shirt-sky",
    name: "Oxford Uniform Shirt · Sky",
    label: "Oxford Shirt",
    kind: "shirt",
    color: "#A3D3EB",
    tag: "₹749",
    description: "Button-down oxford with a small embroidered mark. Front desk, sales floor, boardroom.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    fabric: "Cotton oxford weave",
    gsm: "130",
    methods: ["Embroidery"],
    service: "formal-shirts",
    collection: "corporate",
  },
  {
    id: "varsity-jacket",
    name: "Varsity Jacket",
    label: "Varsity Jacket",
    kind: "varsity",
    color: "#7A1F2B",
    accent: "#EFEBE2",
    tag: "₹2,450",
    description: "Wool-feel body, contrast sleeves, chenille letter. Batch jackets that get worn for years.",
    details: ["Melton-feel body", "Contrast sleeves", "Chenille patch"],
    fabric: "Poly-wool body, PU-look sleeves",
    gsm: "450",
    methods: ["Embroidery", "Chenille patches"],
    service: "college-fest-merch",
    collection: "street",
  },
];

/** Extra pieces that only appear in the 3D showroom. */
const showroomExtras: Product[] = [
  {
    id: "basketball-tank",
    name: "Basketball Jersey · Ink",
    label: "Reversible Court Tank",
    kind: "tank",
    color: "#15161A",
    accent: "#F5E400",
    tag: "₹429",
    description: "Mesh court tank with bold numbers. Reversible option for practice bibs.",
    details: ["Micro-mesh", "Bound armholes", "Names & numbers"],
    fabric: "100% polyester mesh",
    gsm: "150",
    methods: ["Sublimation", "Vinyl / HTV"],
    service: "custom-jerseys",
    collection: "team",
  },
  {
    id: "esports-jersey",
    name: "Esports Jersey · Volt",
    label: "Esports Pro Jersey",
    kind: "jersey",
    color: "#111214",
    accent: "#C6FF3D",
    tag: "₹499",
    description: "Sublimated pro jersey with sponsor-ready panels and gamertags on the back.",
    details: ["160 GSM dri-fit", "Sponsor panels", "Gamertags"],
    fabric: "100% polyester",
    gsm: "160",
    methods: ["Sublimation"],
    service: "custom-jerseys",
    collection: "team",
  },
  {
    id: "match-shorts",
    name: "Match Shorts · Cobalt",
    label: "Match Shorts",
    kind: "shorts",
    color: "#1E4FD8",
    accent: "#F5E400",
    tag: "₹299",
    description: "Lightweight shorts that match the jersey, with player number on the leg.",
    details: ["Dri-fit", "Elastic waist", "Number print"],
    fabric: "100% polyester",
    gsm: "140",
    methods: ["Sublimation", "Vinyl / HTV"],
    service: "tournament-event-kits",
    collection: "team",
  },
  {
    id: "team-cap",
    name: "Team Cap · Graphite",
    label: "Six-Panel Team Cap",
    kind: "cap",
    color: "#2A2D31",
    accent: "#F5E400",
    tag: "₹229",
    description: "Six-panel cap with a structured front and 3D puff embroidery.",
    details: ["Cotton twill", "Snapback", "3D puff"],
    fabric: "Cotton twill",
    gsm: "—",
    methods: ["Embroidery", "Puff embroidery"],
    service: "caps-accessories",
    collection: "team",
  },
  {
    id: "hs-pro-polo-navy",
    name: "HS Pro Polo · Navy",
    label: "HS Pro Polo 260",
    kind: "polo",
    color: "#1B2A4A",
    tag: "₹549",
    description: "Our heaviest polo: 260 GSM combed cotton with a crisp collar that stays flat.",
    details: ["260 GSM combed", "Tipped collar option", "Side vents"],
    fabric: "Combed cotton piqué",
    gsm: "260",
    methods: ["Embroidery", "DTF"],
    service: "custom-polos",
    collection: "corporate",
  },
  {
    id: "staff-apron",
    name: "Café Apron · Olive",
    label: "Café Staff Apron",
    kind: "apron",
    color: "#4F5A3A",
    accent: "#C9A46A",
    tag: "₹399",
    description: "Canvas apron with leather-look straps and a split pocket. Café and hospitality favourite.",
    details: ["Heavy canvas", "Split pocket", "Adjustable neck"],
    fabric: "Cotton canvas",
    gsm: "320",
    methods: ["Embroidery", "Screen print"],
    service: "corporate-uniforms",
    collection: "corporate",
  },
  {
    id: "staff-zip-charcoal",
    name: "Staff Zip Layer · Charcoal",
    label: "Staff Zip Layer",
    kind: "zip",
    color: "#3A3D42",
    tag: "₹649",
    description: "A smart zip layer for warehouse and field teams, with an embroidered chest mark.",
    details: ["420 GSM fleece", "Metal zip", "Embroidered"],
    fabric: "Cotton-poly fleece",
    gsm: "420",
    methods: ["Embroidery"],
    service: "corporate-uniforms",
    collection: "corporate",
  },
  {
    id: "merch-tote",
    name: "Canvas Tote · Natural",
    label: "Canvas Merch Tote",
    kind: "tote",
    color: "#E4DCC8",
    tag: "₹249",
    description: "Heavy canvas tote for launches, fests and onboarding kits.",
    details: ["10 oz canvas", "Long handles", "Screen printed"],
    fabric: "Cotton canvas",
    gsm: "340",
    methods: ["Screen print", "DTF"],
    service: "caps-accessories",
    collection: "street",
  },
];

export const allProducts: Product[] = [...railProducts, ...showroomExtras];

export const collections: { id: Collection; label: string; words: [string, string]; title: string }[] = [
  { id: "team", label: "Team", words: ["team", "kits"], title: "Team & Sport" },
  { id: "corporate", label: "Corporate", words: ["office", "wear"], title: "Corporate" },
  { id: "street", label: "Street", words: ["street", "merch"], title: "Streetwear & Merch" },
];

export function productsByCollection(c: Collection, max = 6) {
  return allProducts.filter((p) => p.collection === c).slice(0, max);
}

export function getProduct(id: string) {
  return allProducts.find((p) => p.id === id);
}
