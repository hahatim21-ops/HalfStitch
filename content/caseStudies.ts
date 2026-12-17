/**
 * PLACEHOLDER case studies: invented projects for the demo. Replace with real work before launch.
 */
export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  summary: string;
  category: "Team & Sport" | "Corporate" | "Events" | "Streetwear";
  stats: { value: string; label: string }[];
  method: string;
  color: string;
  accent: string;
  kind: "jersey" | "polo" | "tee" | "hoodie" | "varsity" | "cap";
  story: string[];
  placeholder: true;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "orbitline-esports",
    client: "Orbitline Esports",
    title: "320 pro jerseys for a national LAN final",
    summary: "320 sublimated jerseys with player names, delivered in 10 days for a national LAN final.",
    category: "Team & Sport",
    stats: [
      { value: "320", label: "jerseys" },
      { value: "10", label: "days" },
      { value: "24", label: "rosters" },
    ],
    method: "Sublimation + vinyl gamertags",
    color: "#111214",
    accent: "#C6FF3D",
    kind: "jersey",
    story: [
      "Twenty-four rosters, each with its own sponsor panel and gamertags on the back. Final rosters landed eleven days before the event.",
      "We proofed every player name in a shared sheet, sublimated the panels in two shifts and packed each roster in its own labelled carton.",
      "Everything arrived at the venue with a day to spare, including six spare jerseys per team for last-minute subs.",
    ],
    placeholder: true,
  },
  {
    slug: "northpine-logistics",
    client: "Northpine Logistics",
    title: "1,100 polos across six warehouses",
    summary: "1,100 embroidered polos across 6 warehouses, two sizes per employee, shipped in 15 days.",
    category: "Corporate",
    stats: [
      { value: "1,100", label: "polos" },
      { value: "6", label: "warehouses" },
      { value: "15", label: "days" },
    ],
    method: "Embroidery on 240 GSM HS Pro polos",
    color: "#185B37",
    accent: "#EFEBE2",
    kind: "polo",
    story: [
      "Every employee got two polos in their own size, which meant 550 size entries across six sites, collected through a simple form we set up.",
      "We embroidered chest marks and site codes on the sleeve, then packed by warehouse and by person so local managers could hand out in minutes.",
      "The reorder for new joiners matches the first batch thread for thread.",
    ],
    placeholder: true,
  },
  {
    slug: "monsoon-run-club",
    client: "Monsoon Run Club",
    title: "3,000 tees ready three days early",
    summary: "2,400 race tees + 600 volunteer tees, DTF printed with sponsor logos, ready 3 days before race day.",
    category: "Events",
    stats: [
      { value: "2,400", label: "race tees" },
      { value: "600", label: "volunteer tees" },
      { value: "3", label: "days early" },
    ],
    method: "DTF on 160 GSM dri-fit",
    color: "#F5E400",
    accent: "#0B0B0C",
    kind: "tee",
    story: [
      "Eleven sponsor logos, two tee designs and a size split that changed twice. DTF meant we could print in full colour without re-making screens every time.",
      "Volunteer tees went in high-vis yellow with a back print readable from fifty metres.",
      "Bib-collection day had every tee bagged by size, three days ahead of the gun.",
    ],
    placeholder: true,
  },
  {
    slug: "ashgrove-batch-hoodies",
    client: "Ashgrove International School",
    title: "400 batch hoodies, zero fit complaints",
    summary: "400 batch hoodies with embroidered crests and every student's name on the sleeve.",
    category: "Streetwear",
    stats: [
      { value: "400", label: "hoodies" },
      { value: "400", label: "names" },
      { value: "18", label: "days" },
    ],
    method: "Embroidery + sleeve names in vinyl",
    color: "#1B2A4A",
    accent: "#EFEBE2",
    kind: "hoodie",
    story: [
      "We ran a try-on day at the school with a full size set, so students picked sizes in person instead of guessing.",
      "Crests were embroidered on the chest, names pressed on the left sleeve.",
      "Delivered in class-wise bags before graduation week.",
    ],
    placeholder: true,
  },
  {
    slug: "redfern-cricket",
    client: "Redfern Cricket Club",
    title: "A full season of whites that stayed white",
    summary: "Match whites, coloured T20 kits and caps for four squads.",
    category: "Team & Sport",
    stats: [
      { value: "4", label: "squads" },
      { value: "180", label: "pieces" },
      { value: "1", label: "season, no fade" },
    ],
    method: "Sublimation + embroidery",
    color: "#F4F2EC",
    accent: "#1B2A4A",
    kind: "jersey",
    story: [
      "Whites for the long format, sublimated coloured kits for T20, and caps for every player.",
      "Navy tipping and crests embroidered; numbers in heat-pressed vinyl.",
      "After a full season of washes, the colours are still crisp.",
    ],
    placeholder: true,
  },
  {
    slug: "kairo-launch",
    client: "Kairo Coffee Roasters",
    title: "Launch-day merch in six hours",
    summary: "Same-day tees, caps and aprons for a new café opening.",
    category: "Corporate",
    stats: [
      { value: "6", label: "hours" },
      { value: "45", label: "pieces" },
      { value: "3", label: "products" },
    ],
    method: "DTF + embroidery",
    color: "#4F5A3A",
    accent: "#C9A46A",
    kind: "cap",
    story: [
      "Ordered at noon, picked up at six. Tees for the team, aprons for the baristas and caps for the first fifty customers.",
      "DTF for the tees, embroidery for the aprons and caps.",
      "They've since moved their full staff uniform to us.",
    ],
    placeholder: true,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
