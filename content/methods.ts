export interface Method {
  id: string;
  name: string;
  short: string;
  /** what the home-page scroll scene shows */
  scene: string;
  description: string;
  bestFor: string;
  minQty: string;
  colours: string;
  feel: string;
  durability: string;
  /** relative cost per piece at 50 and 500 pieces (₹ to ₹₹₹₹) */
  cost50: string;
  cost500: string;
}

export const methods: Method[] = [
  {
    id: "screen",
    name: "Screen Printing",
    short: "Bold 1–6 colour art. Cheapest per piece at volume.",
    scene: "The print builds up one ink layer at a time.",
    description:
      "Ink is pushed through a mesh screen, one screen per colour. Setup takes time, but once the screens are made every extra piece is cheap and the colour is rich and punchy.",
    bestFor: "Large runs with bold, flat artwork",
    minQty: "50+",
    colours: "1–6 spot colours",
    feel: "Slight ink layer",
    durability: "Excellent",
    cost50: "₹₹₹",
    cost500: "₹",
  },
  {
    id: "dtf",
    name: "DTF (Direct-to-Film)",
    short: "Full colour on any fabric colour. Small runs, same day.",
    scene: "The transfer film peels away to reveal the print.",
    description:
      "Your art is printed onto a film, powdered with adhesive and heat-pressed onto the garment. Full colour, gradients and fine detail on cotton, poly or blends, light or dark.",
    bestFor: "Small runs, detailed art, same-day orders",
    minQty: "1",
    colours: "Unlimited",
    feel: "Smooth, thin film",
    durability: "Very good",
    cost50: "₹₹",
    cost500: "₹₹",
  },
  {
    id: "dtg",
    name: "DTG (Direct-to-Garment)",
    short: "Soft-hand full colour on 100% cotton.",
    scene: "Ink sinks into the cotton, soft and full colour.",
    description:
      "An inkjet printer sprays water-based ink straight into the cotton. No setup, no minimums, and the print feels like part of the shirt.",
    bestFor: "One-offs and small batches on cotton",
    minQty: "1",
    colours: "Unlimited",
    feel: "Softest, almost no hand",
    durability: "Good",
    cost50: "₹₹₹",
    cost500: "₹₹₹",
  },
  {
    id: "sublimation",
    name: "Sublimation",
    short: "Edge-to-edge colour dyed into polyester.",
    scene: "Colour floods the whole garment, seam to seam.",
    description:
      "Ink turns to gas under heat and dyes the polyester fibres themselves, so all-over patterns never crack, peel or fade. The standard for jerseys and sportswear.",
    bestFor: "Jerseys, sportswear, all-over prints",
    minQty: "1",
    colours: "Unlimited, all-over",
    feel: "Zero feel, it's in the fibre",
    durability: "Permanent",
    cost50: "₹₹",
    cost500: "₹",
  },
  {
    id: "embroidery",
    name: "Embroidery",
    short: "Stitched logos on polos, caps and hoodies. 3D puff too.",
    scene: "The logo stitches itself in, thread by thread.",
    description:
      "Your logo is digitised into a stitch file and sewn with polyester thread. It looks premium, survives everything, and 3D puff embroidery adds a raised, structured finish on caps.",
    bestFor: "Polos, caps, hoodies, uniforms",
    minQty: "1",
    colours: "Up to 12 thread colours",
    feel: "Raised, textured",
    durability: "Outlasts the garment",
    cost50: "₹₹₹",
    cost500: "₹₹",
  },
  {
    id: "puff",
    name: "Puff Print",
    short: "Raised, textured ink for streetwear graphics.",
    scene: "The ink rises off the fabric like it's breathing.",
    description:
      "A special additive makes the ink expand under heat, leaving a soft, raised 3D print. Great for chest logos and statement back graphics.",
    bestFor: "Streetwear, statement graphics",
    minQty: "30+",
    colours: "1–3",
    feel: "Raised and spongy",
    durability: "Very good",
    cost50: "₹₹₹",
    cost500: "₹₹",
  },
  {
    id: "vinyl",
    name: "Vinyl / HTV",
    short: "Names and numbers, including metallic gold and silver foil.",
    scene: "Names and numbers press on in gold foil.",
    description:
      "Heat-transfer vinyl is cut by a plotter and pressed on. Perfect for individual names and numbers, with matte, metallic, reflective and foil finishes.",
    bestFor: "Names & numbers, personalisation",
    minQty: "1",
    colours: "1–2 per design",
    feel: "Smooth, slightly raised",
    durability: "Very good",
    cost50: "₹₹",
    cost500: "₹₹",
  },
  {
    id: "labels",
    name: "Woven & Printed Labels",
    short: "Neck labels and hem tags for private label.",
    scene: "Your label lands in the neck, your tag on the hem.",
    description:
      "Woven neck labels, printed care labels, hem flags and neck prints that turn a blank into your brand. Essential for private label runs.",
    bestFor: "Private label, retail-ready drops",
    minQty: "100+",
    colours: "Up to 8 (woven)",
    feel: "Soft damask weave",
    durability: "Permanent",
    cost50: "—",
    cost500: "₹",
  },
];

export function getMethod(id: string) {
  return methods.find((m) => m.id === id);
}
