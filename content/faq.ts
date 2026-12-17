export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    id: "minimum",
    q: "What's your minimum order?",
    a: "There's no minimum on Express: one tee is fine. Next-Day starts at 16 pieces. Pricing gets noticeably better from 50 pieces, and again past 100 and 500.",
  },
  {
    id: "cost",
    q: "How much does a custom tee, polo or jersey cost?",
    a: "Tees start from ₹279, polos from ₹389 and sublimated jerseys from ₹449 per piece for a one-colour logo, GST extra. The final number depends on quantity, fabric and decoration, and we always send a clear quote before you pay. (Prices are placeholders.)",
  },
  {
    id: "how-long",
    q: "How long does an order take?",
    a: "Express: same day if you order and pay by 1 PM. Next-Day: delivered in Mumbai the day after mockup approval. Bulk runs: around 3–4 weeks from approved design, a little longer if you want a physical sample first.",
  },
  {
    id: "tomorrow",
    q: "Can I get 20–40 tees by tomorrow?",
    a: "Yes. That's exactly what Next-Day is for. Approve your mockup and pay today, and we print and deliver anywhere in Mumbai tomorrow.",
  },
  {
    id: "design",
    q: "Can you help with the design?",
    a: "That's half the job. Our in-house designers turn a sketch, a logo or a vibe into mockups within 24 hours, and revisions are free until it's right.",
  },
  {
    id: "payment",
    q: "What are the payment terms?",
    a: "Bulk orders: 50% advance to start, 50% on dispatch. Express and Next-Day are paid in full upfront. Every order gets a GST invoice.",
  },
  {
    id: "visit",
    q: "Can I visit the studio?",
    a: "Please do. We're at Kamala Mills, Lower Parel. Feel the fabrics, see print samples and meet the team. Drop us a WhatsApp so someone's free to walk you through.",
  },
  {
    id: "international",
    q: "Do you deliver outside Mumbai, or internationally?",
    a: "Everywhere in India by courier, and internationally to the Gulf, East Africa, the UK, the US, Southeast Asia and Australia. We invoice in INR or USD and courier fabric swatches first if you want them.",
  },
  {
    id: "artwork",
    q: "What file format should my artwork be in?",
    a: "Vector files (AI, PDF, SVG, EPS) are ideal. High-res PNG at 300 DPI works too. If all you have is a photo of a logo on a napkin, send it anyway: we'll redraw it.",
  },
  {
    id: "sample",
    q: "Can I get a sample before the bulk order?",
    a: "Yes. Runs over 500 pieces get a physical sample as standard. For smaller runs we can make one on request, and the cost is adjusted against your final order.",
  },
];

export function getFaqs(ids: string[]) {
  return ids.map((id) => faqs.find((f) => f.id === id)).filter(Boolean) as FaqItem[];
}
