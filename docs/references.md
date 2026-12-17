# References — what we borrow (and what we don't)

Studied on 2026-11-26. Nothing below is copied verbatim: no brand names, logos, copy or images from these sites appear in HALFSTITCH.

## 1. Content / IA reference — a Mumbai custom-apparel studio site

Borrowed **structure only**:

- Hero → trust strip → speed tiers (same-day / next-day / bulk) → starting prices → service grid → selected work → studio clips → why us → 5-step process → decoration methods → reviews → international → FAQ → buying guides → quote form with contact block.
- Quote form fields: name, phone/WhatsApp, email, company/college, product type (dropdown), quantity bands, needed-by date, delivery city, free-text details.
- FAQ topics: minimum order, prices, lead time, rush orders, design help, payment terms, location/visits, delivery outside the city.
- Guides: GSM explainer, method comparison, size chart, team-kit planning.

All HALFSTITCH copy, numbers, tiers and prices are our own (and marked as placeholders in `/content`).

## 2. Product Rail Gallery (21st.dev, MIT)

The registry source sits behind a login (the shadcn CLI URL returns 403), so `components/rail/product-rail.tsx` is our own implementation of the behaviour we observed and the published description:

- Garments hang **side-on** (narrow profile, slight perspective) from hangers on a horizontal rail; a paper price tag dangles off each hanger at an angle.
- Hover/focus **turns the piece to face you** (rotateY → 0) and its neighbours are pushed apart to make room.
- **1-D hanger physics**: drag a hanger and it shoves its neighbours along the rail; let go and pieces swing (pendulum on the hook) and settle back.
- Click / Enter / second tap **lifts the piece off the rail** into an accessible modal with front/back views.
- Keyboard: roving tabindex, ← →, Home/End, Enter, Esc. Touch: tap turns, tap again lifts. Autoplay that pauses on interaction. Reduced motion: no swing, no autoplay.

## 3. Loops Virtual Store (motionsites.ai)

Observed from the public preview (the prompt itself is paywalled):

- Cool, flat **grey studio** room, soft top light, a single chrome rail spanning the frame.
- **Huge faded lowercase type** behind the rack, two lines with a slash ("man / clothing") — low-contrast, slightly darker than the wall.
- Garments hang flat on the rail; the **hovered piece scales forward and centres**, the rest stay put.
- A tiny **yellow label** with black caps text sits under the hovered garment.
- Minimal top-right text nav: `← back · menu · //cart` in small mono.
- **Bottom segmented switcher** — thin black bar, yellow pills mark the ends/active segment.

What we take: palette temperature, the big background words, the yellow label, the mono nav, the switcher, and camera moves between racks (we add a dolly with directional motion blur). Our room, racks (teardrop feet), garments and copy are our own.
