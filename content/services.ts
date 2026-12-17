import type { GarmentKind } from "@/lib/garment-svg";

export interface FabricRow {
  fabric: string;
  gsm: string;
  colours: string;
  bestFor: string;
}

export interface PriceTier {
  qty: string;
  price: string;
}

export interface Service {
  slug: string;
  name: string;
  /** one-line summary used on cards and in the mega menu */
  short: string;
  intro: string;
  kind: GarmentKind;
  color: string;
  accent?: string;
  /** colour of the "back" side used on flip cards */
  backColor?: string;
  fabrics: FabricRow[];
  /** method ids from content/methods.ts */
  methods: string[];
  /** PLACEHOLDER pricing, per piece, one-colour logo, GST extra */
  pricing: PriceTier[];
  /** product ids from content/products.ts for the mini rail */
  products: string[];
  /** faq ids from content/faq.ts */
  faqs: string[];
}

export const services: Service[] = [
  {
    slug: "custom-t-shirts",
    name: "Custom T-shirts",
    short: "180 GSM bio-wash cotton, 240 GSM oversized, 50+ colours.",
    intro:
      "The blank everything starts with. Bio-washed 180 GSM for events and giveaways, 240 GSM heavyweight and oversized for merch people actually keep. Fifty-plus colours in stock, printed your way.",
    kind: "tee",
    color: "#EFEBE2",
    backColor: "#1A1C1F",
    fabrics: [
      { fabric: "Bio-wash cotton", gsm: "180", colours: "50+", bestFor: "Events, giveaways, run clubs" },
      { fabric: "Heavyweight combed cotton", gsm: "240", colours: "30+", bestFor: "Brand merch, retail drops" },
      { fabric: "Oversized enzyme-wash", gsm: "240", colours: "20+", bestFor: "Streetwear, fest merch" },
      { fabric: "Dri-fit polyester", gsm: "140", colours: "25+", bestFor: "Races, sports days" },
    ],
    methods: ["screen", "dtf", "dtg", "embroidery", "puff"],
    pricing: [
      { qty: "1–15", price: "₹449" },
      { qty: "16–40", price: "₹369" },
      { qty: "41–100", price: "₹319" },
      { qty: "101–500", price: "₹289" },
      { qty: "500+", price: "₹279" },
    ],
    products: ["heavyweight-tee-bone", "oversized-tee-ochre", "merch-tote"],
    faqs: ["minimum", "cost", "tomorrow"],
  },
  {
    slug: "custom-polos",
    name: "Custom Polos",
    short: "220 GSM cotton piqué; HS Pro 240 & 260 GSM combed; 90+ colours.",
    intro:
      "Polos that keep their collar. Everyday 220 GSM piqué for big teams, and our HS Pro line in 240 and 260 GSM combed cotton when the polo is the uniform. Ninety-plus colours, tipping optional.",
    kind: "polo",
    color: "#185B37",
    backColor: "#1B2A4A",
    fabrics: [
      { fabric: "Cotton piqué", gsm: "220", colours: "90+", bestFor: "Large teams, events" },
      { fabric: "HS Pro combed piqué", gsm: "240", colours: "40+", bestFor: "Daily uniforms" },
      { fabric: "HS Pro combed piqué", gsm: "260", colours: "25+", bestFor: "Leadership, client-facing staff" },
      { fabric: "Dri-fit piqué", gsm: "180", colours: "30+", bestFor: "Outdoor and field teams" },
    ],
    methods: ["embroidery", "dtf", "screen"],
    pricing: [
      { qty: "1–15", price: "₹589" },
      { qty: "16–40", price: "₹489" },
      { qty: "41–100", price: "₹429" },
      { qty: "101–500", price: "₹399" },
      { qty: "500+", price: "₹389" },
    ],
    products: ["pique-polo-forest", "hs-pro-polo-navy", "cricket-whites"],
    faqs: ["minimum", "cost", "sample"],
  },
  {
    slug: "hoodies-sweatshirts",
    name: "Hoodies & Sweatshirts",
    short: "300 GSM and 420 GSM fleece, pullover or zip.",
    intro:
      "Batch hoodies, crew sweats and zip layers in 300 GSM and 420 GSM brushed fleece. Embroidered, puff printed or screen printed, with hood and sleeve placements if you want them.",
    kind: "hoodie",
    color: "#A0A5AB",
    backColor: "#1D1F22",
    fabrics: [
      { fabric: "Cotton-rich fleece", gsm: "300", colours: "20+", bestFor: "Crewnecks, warm climates" },
      { fabric: "Brushed-back fleece", gsm: "420", colours: "25+", bestFor: "Batch hoodies, merch" },
      { fabric: "French terry", gsm: "320", colours: "12+", bestFor: "Premium retail drops" },
    ],
    methods: ["embroidery", "screen", "dtf", "puff"],
    pricing: [
      { qty: "1–15", price: "₹849" },
      { qty: "16–40", price: "₹699" },
      { qty: "41–100", price: "₹629" },
      { qty: "101–500", price: "₹599" },
      { qty: "500+", price: "₹579" },
    ],
    products: ["hoodie-heather", "crewneck-lilac", "zip-hoodie-black"],
    faqs: ["cost", "how-long", "artwork"],
  },
  {
    slug: "custom-jerseys",
    name: "Custom Jerseys",
    short: "Football, cricket, basketball, esports. Sublimated, names and numbers.",
    intro:
      "Fully sublimated kits for football, cricket, basketball and esports. Any pattern, any colour, edge to edge, with names and numbers that don't crack. Designed with you, proofed per player.",
    kind: "jersey",
    color: "#1E4FD8",
    accent: "#F5E400",
    backColor: "#111214",
    fabrics: [
      { fabric: "Micro-mesh dri-fit", gsm: "160", colours: "Unlimited (sublimated)", bestFor: "Football, esports" },
      { fabric: "Interlock", gsm: "180", colours: "Unlimited (sublimated)", bestFor: "Cricket, long matches" },
      { fabric: "Open mesh", gsm: "150", colours: "Unlimited (sublimated)", bestFor: "Basketball, futsal" },
    ],
    methods: ["sublimation", "vinyl", "embroidery"],
    pricing: [
      { qty: "1–15", price: "₹649" },
      { qty: "16–40", price: "₹549" },
      { qty: "41–100", price: "₹489" },
      { qty: "101–500", price: "₹459" },
      { qty: "500+", price: "₹449" },
    ],
    products: ["football-jersey-cobalt", "cricket-whites", "basketball-tank"],
    faqs: ["how-long", "cost", "design"],
  },
  {
    slug: "tournament-event-kits",
    name: "Tournament & Event Kits",
    short: "Jersey, shorts, socks, caps, bags, referee, organiser and volunteer wear.",
    intro:
      "One team, one look, one supplier. Player kits, referee and organiser wear, volunteer tees, caps and kit bags, designed as a set and delivered sorted by team and size.",
    kind: "shorts",
    color: "#1E4FD8",
    accent: "#F5E400",
    backColor: "#15161A",
    fabrics: [
      { fabric: "Jersey micro-mesh", gsm: "160", colours: "Sublimated", bestFor: "Player jerseys" },
      { fabric: "Dri-fit shorts", gsm: "140", colours: "Sublimated", bestFor: "Match shorts" },
      { fabric: "Bio-wash cotton", gsm: "180", colours: "50+", bestFor: "Volunteer & crew tees" },
    ],
    methods: ["sublimation", "vinyl", "dtf", "embroidery"],
    pricing: [
      { qty: "1 team (15)", price: "₹2,850 / player" },
      { qty: "4 teams", price: "₹2,590 / player" },
      { qty: "8 teams", price: "₹2,450 / player" },
      { qty: "16+ teams", price: "₹2,350 / player" },
    ],
    products: ["football-jersey-cobalt", "match-shorts", "team-cap"],
    faqs: ["how-long", "sample", "international"],
  },
  {
    slug: "corporate-uniforms",
    name: "Corporate Uniforms",
    short: "Polos, shirts, staff wear, aprons, jackets.",
    intro:
      "Uniforms for offices, warehouses, cafés and field teams. We handle size collection, per-location packing and reorders that match the first batch exactly.",
    kind: "apron",
    color: "#4F5A3A",
    accent: "#C9A46A",
    backColor: "#1B2A4A",
    fabrics: [
      { fabric: "Cotton piqué", gsm: "220–260", colours: "90+", bestFor: "Polos" },
      { fabric: "Oxford / poplin", gsm: "110–130", colours: "20+", bestFor: "Shirts" },
      { fabric: "Canvas", gsm: "320", colours: "10+", bestFor: "Aprons" },
      { fabric: "Fleece / softshell", gsm: "300–420", colours: "15+", bestFor: "Jackets & layers" },
    ],
    methods: ["embroidery", "dtf", "screen"],
    pricing: [
      { qty: "16–40", price: "₹499" },
      { qty: "41–100", price: "₹449" },
      { qty: "101–500", price: "₹409" },
      { qty: "500+", price: "₹389" },
    ],
    products: ["pique-polo-forest", "staff-apron", "staff-zip-charcoal"],
    faqs: ["payment", "sample", "minimum"],
  },
  {
    slug: "onboarding-merch-kits",
    name: "Onboarding & Merch Kits",
    short: "Tees, caps, bottles, mugs, diaries, laptop sleeves, in branded boxes.",
    intro:
      "Day-one kits people unbox on camera. Apparel plus bottles, mugs, diaries and laptop sleeves, packed in a branded box and shipped to homes or offices across India.",
    kind: "tote",
    color: "#E4DCC8",
    backColor: "#1A1C1F",
    fabrics: [
      { fabric: "Heavyweight tee", gsm: "240", colours: "30+", bestFor: "Kit hero piece" },
      { fabric: "Canvas tote", gsm: "340", colours: "6", bestFor: "Carry-all" },
      { fabric: "Twill cap", gsm: "—", colours: "15+", bestFor: "Add-on" },
    ],
    methods: ["screen", "dtf", "embroidery"],
    pricing: [
      { qty: "25–50 kits", price: "From ₹1,450 / kit" },
      { qty: "51–200 kits", price: "From ₹1,290 / kit" },
      { qty: "200+ kits", price: "From ₹1,150 / kit" },
    ],
    products: ["heavyweight-tee-bone", "merch-tote", "team-cap"],
    faqs: ["design", "international", "payment"],
  },
  {
    slug: "college-fest-merch",
    name: "College & Fest Merch",
    short: "Fest tees, committee jerseys, batch hoodies, club merch.",
    intro:
      "Fest tees by the thousand, committee jerseys with nicknames, batch hoodies and varsity jackets. We work around exam calendars and last-minute size lists.",
    kind: "varsity",
    color: "#7A1F2B",
    accent: "#EFEBE2",
    backColor: "#DE9C31",
    fabrics: [
      { fabric: "Bio-wash cotton", gsm: "180", colours: "50+", bestFor: "Fest tees" },
      { fabric: "Dri-fit", gsm: "160", colours: "Sublimated", bestFor: "Committee jerseys" },
      { fabric: "Fleece", gsm: "420", colours: "25+", bestFor: "Batch hoodies" },
    ],
    methods: ["screen", "dtf", "sublimation", "embroidery", "puff"],
    pricing: [
      { qty: "16–40", price: "₹369" },
      { qty: "41–100", price: "₹319" },
      { qty: "101–500", price: "₹289" },
      { qty: "500+", price: "₹279" },
    ],
    products: ["varsity-jacket", "oversized-tee-ochre", "hoodie-heather"],
    faqs: ["tomorrow", "design", "payment"],
  },
  {
    slug: "formal-shirts",
    name: "Formal Shirts",
    short: "Men's and women's, embroidered logo.",
    intro:
      "Oxford and poplin shirts in men's and women's cuts, with a neat embroidered mark on the chest or cuff. For front desks, sales floors and anyone who meets clients.",
    kind: "shirt",
    color: "#A3D3EB",
    backColor: "#F4F2EC",
    fabrics: [
      { fabric: "Cotton oxford", gsm: "130", colours: "12", bestFor: "Everyday office" },
      { fabric: "Poplin", gsm: "110", colours: "15", bestFor: "Formal, hot climates" },
      { fabric: "Stretch cotton", gsm: "120", colours: "8", bestFor: "Women's fit" },
    ],
    methods: ["embroidery"],
    pricing: [
      { qty: "16–40", price: "₹949" },
      { qty: "41–100", price: "₹849" },
      { qty: "101–500", price: "₹789" },
      { qty: "500+", price: "₹749" },
    ],
    products: ["oxford-shirt-sky", "hs-pro-polo-navy", "pique-polo-forest"],
    faqs: ["sample", "minimum", "artwork"],
  },
  {
    slug: "caps-accessories",
    name: "Caps & Accessories",
    short: "Caps, totes, mugs, socks.",
    intro:
      "The add-ons that finish a drop: six-panel caps with puff embroidery, canvas totes, mugs and custom-knit socks.",
    kind: "cap",
    color: "#2A2D31",
    accent: "#F5E400",
    backColor: "#E4DCC8",
    fabrics: [
      { fabric: "Cotton twill cap", gsm: "—", colours: "15+", bestFor: "Teams, staff" },
      { fabric: "Canvas tote", gsm: "340", colours: "6", bestFor: "Events, retail" },
      { fabric: "Knit socks", gsm: "—", colours: "Custom knit", bestFor: "Merch, kits" },
    ],
    methods: ["embroidery", "screen", "dtf"],
    pricing: [
      { qty: "1–15", price: "₹349" },
      { qty: "16–40", price: "₹289" },
      { qty: "41–100", price: "₹259" },
      { qty: "100+", price: "₹229" },
    ],
    products: ["team-cap", "merch-tote", "heavyweight-tee-bone"],
    faqs: ["cost", "artwork", "minimum"],
  },
  {
    slug: "private-label-production",
    name: "Private Label Production",
    short: "Your brand, our factory: woven labels, neck prints, hang tags, poly bags.",
    intro:
      "Launching a clothing label? We cut, sew, print and finish under your name: woven neck labels, printed care labels, hang tags and branded poly bags. Samples first, always.",
    kind: "oversized",
    color: "#1A1C1F",
    backColor: "#EFEBE2",
    fabrics: [
      { fabric: "Heavyweight jersey", gsm: "240–280", colours: "Dyed to order", bestFor: "Premium tees" },
      { fabric: "Fleece", gsm: "420–480", colours: "Dyed to order", bestFor: "Hoodies" },
      { fabric: "French terry", gsm: "320", colours: "Dyed to order", bestFor: "Sweats, shorts" },
    ],
    methods: ["labels", "screen", "puff", "embroidery"],
    pricing: [
      { qty: "100–300", price: "Quote on sample" },
      { qty: "300–1,000", price: "Quote on sample" },
      { qty: "1,000+", price: "Quote on sample" },
    ],
    products: ["oversized-tee-ochre", "heavyweight-tee-bone", "zip-hoodie-black"],
    faqs: ["sample", "artwork", "visit"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
