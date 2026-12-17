# Claude Code prompt: HALFSTITCH custom apparel website

Copy everything below the line into Claude Code (start it with `claude --chrome` so it can use Claude in Chrome on this laptop).

---

You are building the full marketing + ordering website for **HALFSTITCH**, a fictional custom-apparel studio based in Mumbai, India. We design, print, embroider, stitch and ship custom tees, polos, hoodies, jerseys, uniforms and merch for teams, companies, colleges and creators. The site must feel premium and alive: heavy use of **motion, scroll-driven effects and tactile, physical interactions** (garments on a rail, a virtual showroom). It should look like an award-level fashion site, not a generic SaaS template.

## 0. Before you write code: research with Claude in Chrome

Use Claude in Chrome on this laptop to open and study these references. Take screenshots, watch the animations, and write a short `docs/references.md` noting what you will borrow (layout, motion, timing, interaction). **Do not copy any brand names, logos, copy or images from them.**

1. **Content/data reference:** https://therandomsstudios.com/ — study the information architecture only (service list, printing methods, speed tiers, process steps, FAQ topics, quote form fields, section order). All copy on our site must be rewritten in our own words for HALFSTITCH.
2. **UI/motion reference A:** https://21st.dev/@dhxwhy/components/product-rail-gallery — "Product Rail Gallery": garment photos hang from hangers on a clothing rail, turn toward you on hover (perspective rotate), slide along the rail with 1-D hanger physics (dragging one pushes its neighbours, released pieces swing and settle), and lift off the rail into an accessible modal showing the back. Keyboard (arrow keys, Home/End, Enter), touch (tap to turn, tap again to lift), autoplay, light/dark, reduced-motion. MIT licensed. Install it into the project with the shadcn CLI (use the "CLI" button on that page for the exact command, typically `npx shadcn@latest add "https://21st.dev/r/dhxwhy/product-rail-gallery"`), then restyle it to our brand.
3. **UI/motion reference B:** https://motionsites.ai/?prompt=loops-virtual-store — "Loops Virtual Store": a 3D virtual clothing store. Cool grey studio room with soft volumetric light, chrome clothing racks with teardrop feet, huge faded background typography ("man / clothing") behind the rack, the hovered garment scales forward with a small **yellow highlight label** under it, minimal top nav ("← back · menu · //cart"), a bottom segmented switcher (`Store | Man | Woman`) with yellow active pills, and **camera dolly transitions with motion blur** when moving between racks/rooms. Recreate this feel in our own design (the prompt on that page is paywalled, so build from what you observe).

## 1. Tech stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
- `motion` (Framer Motion) for component and layout animation, page transitions, shared-element transitions
- GSAP + ScrollTrigger for pinned, scrubbed scroll sequences
- Lenis for smooth scrolling (synced with ScrollTrigger)
- React Three Fiber + @react-three/drei (+ @react-three/postprocessing for motion blur/bloom) for the 3D showroom
- Fonts via `next/font`: a condensed grotesk display face (e.g. "Anton" or "Bebas Neue") + a clean sans for body (e.g. "Inter" or "Geist") + a mono for labels/prices (e.g. "JetBrains Mono")
- All content in typed data files under `/content` (services.ts, methods.ts, products.ts, clients.ts, testimonials.ts, faq.ts, caseStudies.ts) so it is easy to edit later
- Respect `prefers-reduced-motion` everywhere (fall back to simple fades, disable 3D camera moves and physics autoplay)
- Lighthouse target: Performance 85+ on desktop, Accessibility 95+. Lazy-load the 3D scene, use `next/image`, code-split heavy sections.

## 2. Brand

- **Name:** HALFSTITCH (wordmark in caps; short mark "HS" for favicon)
- **Tagline:** "Made to your mark."
- **Voice:** confident, short sentences, a little streetwear attitude, never corporate
- **Palette:** studio grey `#C9CDD2` / graphite `#1A1C1F` / bone `#EFEBE2` / signal yellow `#F5E400` (accent, used sparingly for labels, active states, CTAs) / ink black `#0B0B0C`
- **Look:** big faded outline typography behind objects, monospace labels with `//` prefixes (e.g. `//cart`, `//methods`), yellow pill labels, generous whitespace, grain overlay (subtle noise texture), dark mode by default with a light toggle
- **Location (fictional):** Unit 7, Kamala Mills Compound, Lower Parel, Mumbai 400013. Phone/WhatsApp: +91 90000 00000 (placeholder). Email: studio@halfstitch.in (placeholder).

## 3. Global motion system

Build these as reusable components in `/components/motion`:

- **Preloader:** a needle-and-thread line stitches across the screen (SVG stroke-dashoffset), the HALFSTITCH wordmark "stitches" in, then the curtain splits upward to reveal the hero. Max 1.8s, skipped on repeat visits (sessionStorage, wrapped in try/catch).
- **Smooth scroll:** Lenis on all pages.
- **Custom cursor:** small dot that grows into a ring with a contextual label ("DRAG", "VIEW", "LIFT") over interactive elements. Hide on touch devices.
- **Text reveals:** headings split into lines/words, masked slide-up with stagger on enter.
- **Magnetic buttons:** CTAs pull slightly toward the cursor.
- **Marquees:** infinite, scroll-velocity-aware (speed up and skew with scroll speed, reverse direction on scroll up).
- **Parallax:** images and the big background type move at different rates.
- **Page transitions:** a fabric-swatch wipe (a solid yellow panel with a stitched edge sweeps across) between routes.
- **Scroll progress:** a thin "thread" line at the top that fills as you scroll.
- **Image hover:** garment images swap front→back with a quick 3D flip.

## 4. Home page, section by section (in this order)

1. **Header:** wordmark left; center nav: Services ▾ (mega menu with all services and small animated icons), Methods, Showroom, Our Work, Express, FAQ, Contact; right: `//quote` button (yellow) + WhatsApp icon. Header hides on scroll down, shows on scroll up, gets a blurred glass background once scrolled.

2. **Hero: the clothing rail.** Use the installed Product Rail Gallery as the hero. Eyebrow: "New season · Ten blanks on the rail". Heading: "Your logo. Our rail. Built to be worn." Caption: "Slide a hanger, lift a piece, see the back. Every piece here can carry your print." Behind the rail, a giant faded outline word "CUSTOM" that parallaxes slower than the rail. Buttons: "Get a free mockup" (primary) and "WhatsApp us" (secondary). Under the hero, a small stats ticker: "48,000+ pieces shipped · 260+ brands dressed · 14 countries · 4.8★ average rating" (all placeholder numbers). Rail items are our blanks: Heavyweight Tee (Bone), Oversized Tee (Ochre), Piqué Polo (Forest), Hoodie (Heather), Crewneck (Lilac), Zip Hoodie (Black), Football Jersey (sublimated, Cobalt), Cricket Whites, Oxford Uniform Shirt (Sky), Varsity Jacket. Use the component's built-in garment illustrations for now and leave an `/public/garments/` folder with README explaining how to drop in front/back/side transparent PNG/WebP photos later.

3. **Client logo marquee:** two rows moving in opposite directions, velocity-aware. Use invented client names rendered as simple typographic wordmarks (no real brands): Northpine Logistics, Kairo Coffee Roasters, Saltmarsh Padel Club, Verdant Labs, Orbitline Esports, Monsoon Run Club, Tidewell Hospitality, Ashgrove International School, Brickfield Developers, Lumen & Co. Architects, Quill Capital, Redfern Cricket Club, Paperkite Studio, Zephyr Swim Academy, Nimbus Fintech, Haldi House Bakery, Gridlock FC, Bluehaus Realty, Copperleaf Foods, Stackwise AI. Label the row "Worn by teams at". Grayscale by default; hovering a name turns it yellow.

4. **Speed tiers (pinned, horizontal scroll):** pin the section and scroll three huge cards horizontally:
   - **Express Same-Day:** 1–15 pieces. Order and pay by 1 PM, ready by 7 PM. DTF print on tees.
   - **Next-Day:** 16–40 pieces. Approve the mockup today, delivered in Mumbai tomorrow.
   - **Bulk Run:** 40 to 5,000+ pieces. Around 3–4 weeks from approved design, with a physical sample for runs over 500.
   Each card has an animated clock or calendar illustration that fills as the card enters.

5. **Starting prices (counter animation):** numbers count up on enter. Per piece, one-colour logo, GST extra (placeholder prices): Tees from ₹279, Polos from ₹389, Jerseys from ₹449, Hoodies from ₹579, Caps from ₹229, Tote bags from ₹249, Full tournament kit from ₹2,350 per player. Note: "Final price depends on quantity, fabric and decoration. Mockups and revisions are free."

6. **The Showroom (3D virtual store), the signature section.** Built with React Three Fiber, inspired by reference B:
   - A cool grey studio room, soft light from above, subtle fog, a reflective floor
   - 3 chrome racks with teardrop feet, one per collection: **Team & Sport**, **Corporate**, **Streetwear & Merch**
   - Huge faded background text behind each rack ("team / kits", "office / wear", "street / merch")
   - Garments are flat textured planes (use the rail illustrations exported to textures, or simple coloured garment silhouettes) hanging from hangers with a gentle idle sway
   - Hover a garment: it slides forward and scales up, the others dim, and a **yellow label** shows its name ("SUBLIMATED STRIKER JERSEY"). Click it: it opens the same detail modal as the hero rail (front/back, fabric, GSM, available methods, "Add to quote")
   - **Bottom segmented switcher** `Team | Corporate | Street` with yellow active pills; switching moves the camera with a dolly + motion-blur transition to the next rack (also driven by scroll when the section is pinned)
   - Minimal overlay nav top-right: `← back · menu · //quote (n)` where n is the number of items added to the quote
   - Mobile / reduced-motion fallback: a 2D horizontal swipe carousel of the same items with the same yellow labels

7. **What we make (service grid):** cards that tilt toward the cursor, image flips front→back on hover. Services:
   - Custom T-shirts (180 GSM bio-wash cotton, 240 GSM oversized, 50+ colours)
   - Custom Polos (220 GSM cotton piqué; "HS Pro" 240 and 260 GSM combed cotton; 90+ colours)
   - Hoodies & Sweatshirts (300 GSM and 420 GSM fleece, pullover or zip)
   - Custom Jerseys (football, cricket, basketball, esports; sublimated, with names and numbers)
   - Tournament & Event Kits (jersey, shorts, socks, caps, bags, referee, organiser and volunteer wear)
   - Corporate Uniforms (polos, shirts, staff wear, aprons, jackets)
   - Onboarding & Merch Kits (tees, caps, bottles, mugs, diaries, laptop sleeves, packed in branded boxes)
   - College & Fest Merch (fest tees, committee jerseys, batch hoodies, club merch)
   - Formal Shirts (men's and women's, embroidered logo)
   - Caps & Accessories (caps, totes, mugs, socks)
   - Private Label Production (your brand, our factory: woven labels, neck prints, hang tags, poly bags)

8. **Decoration methods (pinned, scroll-scrubbed).** Pin the section; as you scroll, one blank tee in the center gets decorated method by method, with a side panel that swaps text for each:
   - **Screen Printing:** best for large runs with bold 1–6 colour art; most cost-effective at volume; the print layers in colour by colour as you scroll
   - **DTF (Direct-to-Film):** full-colour, photo-quality art on any fabric colour; great for small runs and same-day orders; the film peels away to reveal the print
   - **DTG (Direct-to-Garment):** soft-hand full-colour prints on 100% cotton for one-offs and small batches
   - **Sublimation:** all-over, edge-to-edge colour that dyes into polyester; used for jerseys and sportswear; the colour floods the whole garment
   - **Embroidery:** stitched logos on polos, caps and hoodies, including 3D puff embroidery; animate stitches drawing in with SVG strokes
   - **Puff Print:** raised, textured ink for streetwear graphics
   - **Vinyl / HTV:** names and numbers on jerseys, including metallic gold and silver foil
   - **Woven & Printed Labels:** neck labels and hem tags for private label
   Closing line: "We pick the method by your artwork, fabric and budget, and we'll tell you why."

9. **Case studies (horizontal drag gallery):** three invented projects, each with a big image placeholder, outcome stats and a "Read the story" link:
   - **Orbitline Esports:** 320 sublimated jerseys with player names, delivered in 10 days for a national LAN final
   - **Northpine Logistics:** 1,100 embroidered polos across 6 warehouses, two sizes per employee, shipped in 15 days
   - **Monsoon Run Club:** 2,400 race tees + 600 volunteer tees, DTF printed with sponsor logos, ready 3 days before race day

10. **Inside the studio:** masonry grid of studio photo and video placeholders (press, embroidery machine, QC table) with parallax and a looping muted video slot.

11. **Why HALFSTITCH:** sticky left heading, right column of reasons that light up as you scroll past them: in-house design team; free mockups with unlimited revisions; everything printed, stitched and checked under one roof; GST invoice on every order; samples before bulk; we ship across India and overseas.

12. **How it works (5 steps, SVG thread path).** A thread line draws itself down the page as you scroll, connecting the steps:
    1. **Tell us:** quantity, deadline, budget, artwork (WhatsApp, call or visit)
    2. **Mockups:** we send designs and fabric options within 24 hours; revisions are free
    3. **Approve & sample:** lock the design and size list; big runs get a physical sample
    4. **Make & check:** print, embroider, stitch and QC in-house
    5. **Deliver:** across Mumbai, India, or shipped internationally

13. **Testimonials.** A stacked card deck you can drag/swipe through (cards rotate slightly and fly off), plus an auto-scrolling marquee of short quotes. **These are PLACEHOLDER testimonials for the demo: put them in `content/testimonials.ts` with `placeholder: true` and a code comment saying they must be replaced with real, verified customer reviews before launch.** Use these:
    - "Our tournament kits showed up two days early and the sublimation hasn't faded after a full season." (Rohan M., Captain, Redfern Cricket Club)
    - "We ordered 900 polos for three offices. Every size list was right and the embroidery is clean." (Ananya S., People Ops, Northpine Logistics)
    - "Same-day tees for our launch party, ordered at noon, picked up by 6. Unreal." (Kabir D., Founder, Kairo Coffee Roasters)
    - "Batch hoodies for 400 students and nobody complained about the fit. That's a first." (Ishita P., Student Council, Ashgrove International School)
    - "They told us to switch from screen print to DTF for our small run and saved us money." (Meera J., Paperkite Studio)
    - "Our private label tees feel like a ₹2,000 brand. Customers keep asking where we make them." (Arjun K., Founder, streetwear label)
    - "Names and numbers on 60 football jerseys, zero spelling mistakes. Gridlock FC is sorted for life." (Faiz A., Manager, Gridlock FC)
    - "Mockups came back the same evening, and they did four rounds of edits without blinking." (Neha R., Marketing, Verdant Labs)
    Show an aggregate badge "4.8★ average from client reviews" (placeholder).

14. **International orders:** an animated dotted world map with arcs flying out from Mumbai to the UAE, Oman, Kenya, Tanzania, the UK, the US, Singapore and Australia. Copy: we ship worldwide, invoice in INR or USD, and send sample swatches by courier.

15. **FAQ:** accordion with smooth height animation and a rotating + icon. Questions: What's your minimum order? (no minimum for Express; 16+ for Next-Day; better pricing from 50) · How much does a custom tee/polo/jersey cost? · How long does an order take? · Can I get 20–40 tees by tomorrow? · Can you help with the design? · What are the payment terms? (bulk: 50% advance, 50% on dispatch; Express/Next-Day: paid in full upfront; GST invoice always) · Can I visit the studio? · Do you deliver outside Mumbai / internationally? · What file format should my artwork be in? · Can I get a sample before the bulk order?

16. **Guides strip:** cards linking to "How to choose GSM", "Screen print vs DTF vs DTG", "Size chart & how to measure", "Planning a tournament kit".

17. **Quote form (multi-step, animated):** step 1 product type (icon chips), step 2 quantity (slider with ranges 1–15, 16–40, 41–100, 101–500, 500–1,000, 1,000+), step 3 decoration method (chips with a "Not sure, recommend one" option), step 4 deadline (date picker) + artwork upload (drag & drop, client-side only for now), step 5 name / company / phone / email / city. Animated progress thread at the top; a confetti-thread burst on submit. Pre-fill the product if the user clicked "Add to quote" in the rail or showroom. For now the submit just logs to the console and shows a success state, with a clear TODO for wiring up email/WhatsApp/CRM. Add a floating WhatsApp button site-wide.

18. **Footer:** giant HALFSTITCH wordmark that reveals letter by letter as you reach the bottom (each letter rises on scroll), contact details, nav columns (Services, Methods, Company, Guides), social links (Instagram, LinkedIn, YouTube placeholders), "GSTIN: placeholder", newsletter field, back-to-top button that scrolls with Lenis.

## 5. Other pages

- `/services/[slug]`: one template for every service: hero with that garment on a mini rail, fabric/GSM table, recommended methods, pricing tiers table, a gallery, related FAQ, quote CTA
- `/methods`: deeper page on each printing method with a comparison table (best for, min qty, colours, feel, durability, cost at 50 vs 500 pieces)
- `/showroom`: full-screen version of the 3D store
- `/work`: filterable grid of case studies (filter chips animate with layout transitions)
- `/express`: Same-Day / Next-Day landing page with a live countdown to the 1 PM daily cut-off (IST)
- `/about`, `/faq`, `/contact` (map embed placeholder + studio hours), `/guides/[slug]`
- 404 page: a single sock hanging on an empty rail, swaying; "This page went missing in the wash."

## 6. Quality bar and process

1. Scaffold the project, install dependencies and the 21st.dev component, and set up the motion system first.
2. Build the home page section by section. After each section, run the dev server and **use Claude in Chrome to open `http://localhost:3000`**, scroll through it, take screenshots at desktop (1440px) and mobile (390px), and fix anything that looks off before moving on.
3. Check that every animation runs at 60fps (no layout thrash; animate transform/opacity only), that nothing overlaps on mobile, that keyboard navigation and focus states work, and that reduced-motion mode is clean.
4. No lorem ipsum. Use the content above. Mark every fake stat, client name and testimonial as placeholder in the content files.
5. Finish with a `README.md` covering how to run it, where content lives, how to swap in real garment photos, and the list of placeholders to replace before launch.
