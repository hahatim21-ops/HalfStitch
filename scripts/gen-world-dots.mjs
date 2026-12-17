// Generates content/world-dots.json from the dotted-map package (run once: node scripts/gen-world-dots.mjs)
import DottedMap from "dotted-map";
import { writeFileSync } from "node:fs";
const map = new DottedMap({ height: 56, grid: "diagonal" });
const pins = {
  mumbai: { lat: 19.0, lng: 72.83 }, uae: { lat: 25.2, lng: 55.27 }, oman: { lat: 23.58, lng: 58.4 },
  kenya: { lat: -1.29, lng: 36.82 }, tanzania: { lat: -6.79, lng: 39.2 }, uk: { lat: 51.5, lng: -0.12 },
  us: { lat: 40.7, lng: -74.0 }, singapore: { lat: 1.35, lng: 103.82 }, australia: { lat: -33.86, lng: 151.2 },
};
const out = { pins: {} };
for (const [k, v] of Object.entries(pins)) { const p = map.getPin(v); out.pins[k] = [Math.round(p.x*10)/10, Math.round(p.y*10)/10]; }
const pts = map.getPoints();
out.width = map.image.width; out.height = map.image.height;
out.points = pts.map((p) => [Math.round(p.x*10)/10, Math.round(p.y*10)/10]);
writeFileSync("content/world-dots.json", JSON.stringify(out));
console.log(out.width, out.height, out.points.length, out.pins);
