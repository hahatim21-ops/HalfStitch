/**
 * PLACEHOLDER: invented client names rendered as typographic wordmarks.
 * Replace with real clients (and permission to show them) before launch.
 */
export interface Client {
  name: string;
  /** typographic treatment for the wordmark */
  style: "sans" | "serif" | "mono" | "display" | "wide";
  placeholder: true;
}

export const clients: Client[] = [
  { name: "Northpine Logistics", style: "wide", placeholder: true },
  { name: "Kairo Coffee Roasters", style: "serif", placeholder: true },
  { name: "Saltmarsh Padel Club", style: "display", placeholder: true },
  { name: "Verdant Labs", style: "mono", placeholder: true },
  { name: "Orbitline Esports", style: "display", placeholder: true },
  { name: "Monsoon Run Club", style: "sans", placeholder: true },
  { name: "Tidewell Hospitality", style: "serif", placeholder: true },
  { name: "Ashgrove International School", style: "serif", placeholder: true },
  { name: "Brickfield Developers", style: "wide", placeholder: true },
  { name: "Lumen & Co. Architects", style: "mono", placeholder: true },
  { name: "Quill Capital", style: "serif", placeholder: true },
  { name: "Redfern Cricket Club", style: "display", placeholder: true },
  { name: "Paperkite Studio", style: "sans", placeholder: true },
  { name: "Zephyr Swim Academy", style: "wide", placeholder: true },
  { name: "Nimbus Fintech", style: "mono", placeholder: true },
  { name: "Haldi House Bakery", style: "serif", placeholder: true },
  { name: "Gridlock FC", style: "display", placeholder: true },
  { name: "Bluehaus Realty", style: "wide", placeholder: true },
  { name: "Copperleaf Foods", style: "sans", placeholder: true },
  { name: "Stackwise AI", style: "mono", placeholder: true },
];

/** PLACEHOLDER headline stats */
export const stats = [
  { value: 48000, suffix: "+", label: "pieces shipped", placeholder: true },
  { value: 260, suffix: "+", label: "brands dressed", placeholder: true },
  { value: 14, suffix: "", label: "countries", placeholder: true },
  { value: 4.8, suffix: "★", label: "average rating", placeholder: true, decimals: 1 },
];
