/** Global site facts. Phone, email and GSTIN are PLACEHOLDERS. */
export const site = {
  name: "HALFSTITCH",
  short: "HS",
  tagline: "Made to your mark.",
  address: ["Unit 7, Kamala Mills Compound", "Lower Parel, Mumbai 400013"],
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsapp: "https://wa.me/919000000000",
  email: "studio@halfstitch.in",
  gstin: "GSTIN: placeholder",
  hours: [
    { day: "Mon – Fri", time: "10:00 – 19:30" },
    { day: "Saturday", time: "10:00 – 17:00" },
    { day: "Sunday", time: "By appointment" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export const speedTiers = [
  {
    id: "express",
    name: "Express Same-Day",
    qty: "1–15 pieces",
    line: "Order and pay by 1 PM. Ready by 7 PM.",
    detail: "DTF print on tees. Birthdays, launches, last-minute crews.",
    kind: "clock" as const,
  },
  {
    id: "next-day",
    name: "Next-Day",
    qty: "16–40 pieces",
    line: "Approve the mockup today. In your hands in Mumbai tomorrow.",
    detail: "Teams, offsites, small events.",
    kind: "sun" as const,
  },
  {
    id: "bulk",
    name: "Bulk Run",
    qty: "40 to 5,000+ pieces",
    line: "Around 3–4 weeks from approved design.",
    detail: "Physical sample first for runs over 500. Better pricing from 50.",
    kind: "calendar" as const,
  },
];

/** PLACEHOLDER starting prices, per piece, one-colour logo, GST extra */
export const startingPrices = [
  { label: "Tees", value: 279, suffix: "" },
  { label: "Polos", value: 389, suffix: "" },
  { label: "Jerseys", value: 449, suffix: "" },
  { label: "Hoodies", value: 579, suffix: "" },
  { label: "Caps", value: 229, suffix: "" },
  { label: "Tote bags", value: 249, suffix: "" },
  { label: "Full tournament kit", value: 2350, suffix: " / player" },
];

export const reasons = [
  { title: "In-house design team", body: "Real designers, not templates. They'll push your idea further than the brief." },
  { title: "Free mockups, unlimited revisions", body: "See it before you pay for it. Change it until it's right." },
  { title: "One roof", body: "Printed, stitched and checked in the same building, so nothing gets lost between vendors." },
  { title: "GST invoice on every order", body: "One tee or ten thousand. Clean paperwork for your finance team." },
  { title: "Samples before bulk", body: "Hold the real thing before we run five hundred of it." },
  { title: "India and overseas", body: "Couriered across India, shipped to the Gulf, Africa, Europe, the US and APAC." },
];

export const steps = [
  { title: "Tell us", body: "Quantity, deadline, budget, artwork. WhatsApp, call or walk in." },
  { title: "Mockups", body: "Designs and fabric options within 24 hours. Revisions are free." },
  { title: "Approve & sample", body: "Lock the design and size list. Big runs get a physical sample." },
  { title: "Make & check", body: "Print, embroider, stitch and QC, all in-house." },
  { title: "Deliver", body: "Across Mumbai, across India, or shipped internationally." },
];

export const destinations = [
  { id: "uae", label: "UAE" },
  { id: "oman", label: "Oman" },
  { id: "kenya", label: "Kenya" },
  { id: "tanzania", label: "Tanzania" },
  { id: "uk", label: "UK" },
  { id: "us", label: "USA" },
  { id: "singapore", label: "Singapore" },
  { id: "australia", label: "Australia" },
] as const;
