/**
 * ⚠️ PLACEHOLDER TESTIMONIALS FOR THE DEMO ONLY.
 * Every entry below is invented. They MUST be replaced with real, verified customer
 * reviews (with the customer's permission) before this site goes live.
 * Do not present these as genuine reviews in production.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  org: string;
  placeholder: true;
}

export const testimonials: Testimonial[] = [
  {
    quote: "Our tournament kits showed up two days early and the sublimation hasn't faded after a full season.",
    name: "Rohan M.",
    role: "Captain",
    org: "Redfern Cricket Club",
    placeholder: true,
  },
  {
    quote: "We ordered 900 polos for three offices. Every size list was right and the embroidery is clean.",
    name: "Ananya S.",
    role: "People Ops",
    org: "Northpine Logistics",
    placeholder: true,
  },
  {
    quote: "Same-day tees for our launch party, ordered at noon, picked up by 6. Unreal.",
    name: "Kabir D.",
    role: "Founder",
    org: "Kairo Coffee Roasters",
    placeholder: true,
  },
  {
    quote: "Batch hoodies for 400 students and nobody complained about the fit. That's a first.",
    name: "Ishita P.",
    role: "Student Council",
    org: "Ashgrove International School",
    placeholder: true,
  },
  {
    quote: "They told us to switch from screen print to DTF for our small run and saved us money.",
    name: "Meera J.",
    role: "Studio",
    org: "Paperkite Studio",
    placeholder: true,
  },
  {
    quote: "Our private label tees feel like a ₹2,000 brand. Customers keep asking where we make them.",
    name: "Arjun K.",
    role: "Founder",
    org: "Streetwear label",
    placeholder: true,
  },
  {
    quote: "Names and numbers on 60 football jerseys, zero spelling mistakes. Gridlock FC is sorted for life.",
    name: "Faiz A.",
    role: "Manager",
    org: "Gridlock FC",
    placeholder: true,
  },
  {
    quote: "Mockups came back the same evening, and they did four rounds of edits without blinking.",
    name: "Neha R.",
    role: "Marketing",
    org: "Verdant Labs",
    placeholder: true,
  },
];

/** PLACEHOLDER aggregate rating */
export const aggregateRating = { value: "4.8", label: "average from client reviews", placeholder: true };
