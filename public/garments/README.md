# Garment photos

Every product on the hero rail, the 3D showroom and in the detail modal falls back to the built-in
SVG illustrations in `lib/garment-svg.ts`. To use real photos instead:

1. Shoot each blank on a plain background, hanging naturally, **front**, **back** and (optional) **side**.
2. Cut them out to **transparent PNG or WebP**, portrait **5:6 ratio** (e.g. 1000 × 1200 px), garment
   centred with the **neckline about 7% from the top** so it lines up with the hanger.
3. Name them by product id, e.g. `heavyweight-tee-bone-front.webp`, `heavyweight-tee-bone-back.webp`,
   `heavyweight-tee-bone-side.webp`, and drop them in this folder.
4. Add the paths to the product in `content/products.ts`:

```ts
{
  id: "heavyweight-tee-bone",
  // …
  image: "/garments/heavyweight-tee-bone-front.webp",
  backImage: "/garments/heavyweight-tee-bone-back.webp",
  sideImage: "/garments/heavyweight-tee-bone-side.webp",
}
```

Keep each file under ~200 KB (WebP at quality 80 is plenty). The showroom loads these as textures,
so very large files will slow its first paint.
