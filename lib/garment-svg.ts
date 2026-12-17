/**
 * Built-in garment illustrations (SVG strings).
 * Used by the hero rail, the 3D showroom (as canvas textures), service cards and the 404 page.
 * When real photos are added under /public/garments, components prefer those (see content/products.ts).
 */

export type GarmentKind =
  | "tee"
  | "oversized"
  | "polo"
  | "hoodie"
  | "crewneck"
  | "zip"
  | "jersey"
  | "tank"
  | "cricket"
  | "shirt"
  | "varsity"
  | "cap"
  | "tote"
  | "shorts"
  | "sock"
  | "apron";

export type GarmentView = "front" | "back";

export interface GarmentArtOptions {
  kind: GarmentKind;
  color: string;
  accent?: string;
  view?: GarmentView;
  /** show the HS chest mark / number print */
  print?: boolean;
  /** text for jersey backs */
  backName?: string;
  backNumber?: string;
}

/* ───────── colour helpers ───────── */
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number) {
  return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
}
/** amt in [-1, 1]: negative darkens, positive lightens */
export function shade(hex: string, amt: number) {
  const [r, g, b] = hexToRgb(hex);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  return rgbToHex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p);
}
export function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
/** a readable print colour on top of a garment colour */
function printOn(hex: string) {
  return luminance(hex) > 0.55 ? "#1A1C1F" : "#EFEBE2";
}

/* ───────── building blocks ───────── */
const DEFS = `<defs>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
<linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
</defs>`;

function body(path: string, color: string, id = "b") {
  const edge = shade(color, -0.28);
  return `<clipPath id="${id}"><path d="${path}"/></clipPath>
<path d="${path}" fill="${color}"/>
<path d="${path}" fill="url(#vs)"/>
<path d="${path}" fill="url(#sh)"/>
<path d="${path}" fill="none" stroke="${edge}" stroke-width="1.3" stroke-linejoin="round"/>`;
}
const fold = (d: string, o = 0.14) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity="${o}" stroke-width="1.4" stroke-linecap="round"/>`;
const stitch = (d: string, color: string) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-opacity=".55" stroke-width=".9" stroke-dasharray="2.6 2.2"/>`;

/** HALFSTITCH mark: a circle, half solid, half stitched */
function mark(cx: number, cy: number, r: number, c: string) {
  return `<g><path d="M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z" fill="${c}"/>
<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}" fill="none" stroke="${c}" stroke-width="${Math.max(1, r / 4.5)}" stroke-dasharray="${r / 3} ${r / 4}"/></g>`;
}

function txt(x: number, y: number, s: string, size: number, fill: string, extra = "") {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Impact, 'Arial Black', 'Helvetica Neue', sans-serif" font-weight="900" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
}

/* ───────── shapes (viewBox 0 0 200 240, neck centred at x=100) ───────── */
const P = {
  tee: "M72 16 Q100 36 128 16 L160 24 Q178 40 196 64 L176 88 L160 76 L160 226 Q100 232 40 226 L40 76 L24 88 L4 64 Q22 40 40 24 Z",
  oversized: "M74 14 Q100 34 126 14 L168 26 Q186 50 198 94 L172 104 L164 86 L166 228 Q100 234 34 228 L36 86 L28 104 L2 94 Q14 50 32 26 Z",
  long: "M70 20 Q100 38 130 20 L156 30 Q176 44 184 80 L196 200 L176 204 L162 104 L160 212 L40 212 L38 104 L24 204 L4 200 L16 80 Q24 44 44 30 Z",
  tank: "M74 14 Q100 48 126 14 L142 16 Q140 58 162 82 L164 226 Q100 232 36 226 L38 82 Q60 58 58 16 Z",
  shirt:
    "M72 16 L100 24 L128 16 L156 28 Q174 44 182 80 L194 204 L176 208 L162 104 L162 220 Q150 230 132 222 Q100 232 68 222 Q50 230 38 220 L38 104 L24 208 L6 204 L18 80 Q26 44 44 28 Z",
};

function tee(o: Required<Pick<GarmentArtOptions, "color" | "view">> & GarmentArtOptions, wide = false) {
  const c = o.color;
  const d = wide ? P.oversized : P.tee;
  const inner = shade(c, -0.38);
  const rib = shade(c, -0.12);
  const front = o.view === "front";
  let s = body(d, c);
  if (front) {
    s += `<path d="M${wide ? 74 : 72} ${wide ? 14 : 16} Q100 ${wide ? 22 : 24} ${wide ? 126 : 128} ${wide ? 14 : 16} Q100 ${wide ? 34 : 36} ${wide ? 74 : 72} ${wide ? 14 : 16} Z" fill="${inner}"/>`;
    s += `<path d="M${wide ? 74 : 72} ${wide ? 14 : 16} Q100 ${wide ? 34 : 36} ${wide ? 126 : 128} ${wide ? 14 : 16}" fill="none" stroke="${rib}" stroke-width="4.5"/>`;
  } else {
    s += `<path d="M${wide ? 74 : 72} ${wide ? 14 : 16} Q100 ${wide ? 22 : 24} ${wide ? 126 : 128} ${wide ? 14 : 16}" fill="none" stroke="${rib}" stroke-width="4.5"/>`;
  }
  s += wide
    ? stitch("M38 220 Q100 226 162 220", shade(c, -0.4)) + fold("M60 110 Q70 160 62 210") + fold("M146 120 Q138 170 144 214", 0.1)
    : stitch("M42 218 Q100 224 158 218", shade(c, -0.4)) + stitch("M171 84 L190 62", shade(c, -0.4)) + stitch("M29 84 L10 62", shade(c, -0.4)) + fold("M62 100 Q72 150 64 208") + fold("M140 110 Q132 160 138 212", 0.1);
  if (o.print) {
    const pc = printOn(c);
    if (front) s += mark(wide ? 128 : 126, 62, 9, pc);
    else s += mark(100, wide ? 96 : 90, wide ? 34 : 26, pc) + (wide ? txt(100, 156, "MADE TO YOUR MARK", 11, pc, 'letter-spacing="1"') : "");
  }
  return s;
}

function polo(o: GarmentArtOptions & { color: string; view: GarmentView }, cricket = false) {
  const c = o.color;
  const trim = o.accent ?? shade(c, -0.18);
  let s = body(P.tee, c);
  const rib = shade(c, -0.1);
  if (o.view === "front") {
    s += `<path d="M95 34 L105 34 L105 74 L95 74 Z" fill="${shade(c, -0.05)}" stroke="${shade(c, -0.25)}" stroke-width=".8"/>`;
    s += `<circle cx="100" cy="47" r="2.3" fill="${shade(c, 0.45)}"/><circle cx="100" cy="61" r="2.3" fill="${shade(c, 0.45)}"/>`;
    s += `<path d="M100 20 L72 13 Q67 24 76 36 L97 42 Z" fill="${rib}" stroke="${shade(c, -0.28)}" stroke-width="1"/>`;
    s += `<path d="M100 20 L128 13 Q133 24 124 36 L103 42 Z" fill="${rib}" stroke="${shade(c, -0.28)}" stroke-width="1"/>`;
    if (cricket) s += `<path d="M72 13 Q67 24 76 36" fill="none" stroke="${trim}" stroke-width="2.2"/><path d="M128 13 Q133 24 124 36" fill="none" stroke="${trim}" stroke-width="2.2"/>`;
  } else {
    s += `<path d="M72 13 Q100 24 128 13 L129 20 Q100 32 71 20 Z" fill="${rib}" stroke="${shade(c, -0.28)}" stroke-width="1"/>`;
    if (cricket) s += `<path d="M71 20 Q100 32 129 20" fill="none" stroke="${trim}" stroke-width="2.2"/>`;
  }
  // sleeve rib cuffs
  s += `<path d="M178 85 L194 66 L190 62 L173 82 Z" fill="${cricket ? trim : rib}"/><path d="M22 85 L6 66 L10 62 L27 82 Z" fill="${cricket ? trim : rib}"/>`;
  s += stitch("M42 218 Q100 224 158 218", shade(c, -0.4)) + fold("M62 100 Q72 150 64 208") + fold("M140 110 Q132 160 138 212", 0.1);
  if (o.print) {
    const pc = cricket ? trim : printOn(c);
    if (o.view === "front") s += mark(128, 66, 8, pc);
    else s += cricket ? txt(100, 120, "07", 44, trim) : mark(100, 70, 10, pc);
  }
  return s;
}

function longSleeve(o: GarmentArtOptions & { color: string; view: GarmentView }, type: "hoodie" | "crewneck" | "zip" | "varsity") {
  const c = o.color;
  const front = o.view === "front";
  const rib = shade(c, -0.14);
  const edge = shade(c, -0.3);
  let s = "";
  const hood = type === "hoodie" || type === "zip";
  if (hood && front) {
    s += `<path d="M60 34 Q56 2 100 0 Q144 2 140 34 Q122 18 100 18 Q78 18 60 34 Z" fill="${shade(c, -0.12)}" stroke="${edge}" stroke-width="1.2"/>`;
  }
  if (type === "varsity") {
    const sleeve = o.accent ?? "#EFEBE2";
    s += body(P.long, sleeve, "bs");
    s += body("M70 20 Q100 38 130 20 L154 30 L160 212 L40 212 L46 30 Z", c, "b");
  } else {
    s += body(P.long, c);
  }
  // cuffs + hem rib
  const cuffC = type === "varsity" ? c : rib;
  s += `<path d="M5 188 L26 192 L24 204 L4 200 Z" fill="${cuffC}" stroke="${edge}" stroke-width=".8"/><path d="M195 188 L174 192 L176 204 L196 200 Z" fill="${cuffC}" stroke="${edge}" stroke-width=".8"/>`;
  s += `<path d="M40 198 L160 198 L160 212 L40 212 Z" fill="${cuffC}" stroke="${edge}" stroke-width=".8"/>`;
  if (type === "varsity") {
    const st = o.accent ?? "#EFEBE2";
    s += `<path d="M40 203 L160 203 M40 207 L160 207" stroke="${st}" stroke-width="1.6"/><path d="M6 195 L25 198 M5 199 L24 202" stroke="${st}" stroke-width="1.4"/><path d="M194 195 L175 198 M195 199 L176 202" stroke="${st}" stroke-width="1.4"/>`;
  }
  if (front) {
    if (hood) {
      s += `<path d="M70 20 Q100 56 130 20 Q100 34 70 20 Z" fill="${shade(c, -0.42)}"/>`;
      s += `<path d="M70 20 Q100 56 130 20" fill="none" stroke="${rib}" stroke-width="4"/>`;
    } else {
      s += `<path d="M74 20 Q100 26 126 20 Q100 40 74 20 Z" fill="${shade(c, -0.4)}"/><path d="M74 20 Q100 40 126 20" fill="none" stroke="${type === "varsity" ? c : rib}" stroke-width="6"/>`;
      if (type === "varsity") s += `<path d="M74 20 Q100 40 126 20" fill="none" stroke="${o.accent ?? "#EFEBE2"}" stroke-width="1.6"/>`;
    }
    if (type === "hoodie") {
      s += `<path d="M88 42 L86 84 M112 42 L114 84" stroke="${shade(c, 0.55)}" stroke-width="2" stroke-linecap="round"/><path d="M84.5 84 L87.5 84 L87 92 L85 92 Z M112.5 84 L115.5 84 L115 92 L113 92 Z" fill="${shade(c, -0.5)}"/>`;
      s += `<path d="M62 146 L138 146 L150 194 L50 194 Z" fill="none" stroke="${edge}" stroke-width="1.2"/>` + stitch("M64 150 L136 150", shade(c, -0.45));
    }
    if (type === "zip") {
      s += `<path d="M100 38 L100 212" stroke="#9aa0a6" stroke-width="2.6"/><path d="M100 38 L100 212" stroke="#555" stroke-width="1" stroke-dasharray="1.5 1.5"/><rect x="97.5" y="46" width="5" height="9" rx="1" fill="#c9cdd2"/>`;
      s += `<path d="M56 150 L92 150 L92 194 L50 194 Z M108 150 L144 150 L150 194 L108 194 Z" fill="none" stroke="${edge}" stroke-width="1.1"/>`;
    }
    if (type === "varsity") {
      for (let i = 0; i < 6; i++) s += `<circle cx="100" cy="${52 + i * 26}" r="3" fill="${shade(c, 0.5)}" stroke="${edge}" stroke-width=".6"/>`;
      s += `<path d="M100 36 L100 198" stroke="${edge}" stroke-width="1"/>`;
      if (o.print !== false) s += txt(130, 104, "H", 40, o.accent ?? "#EFEBE2", `stroke="${shade(c, -0.2)}" stroke-width="1"`);
    }
    s += fold("M60 100 Q70 140 62 186") + fold("M142 106 Q134 150 140 188", 0.1);
    if (o.print && type !== "varsity") s += mark(type === "zip" ? 128 : 100, type === "hoodie" ? 112 : 78, type === "hoodie" ? 14 : 10, printOn(c));
  } else {
    if (hood) {
      s += `<path d="M64 24 Q60 76 100 84 Q140 76 136 24 Q100 12 64 24 Z" fill="${shade(c, -0.06)}" stroke="${edge}" stroke-width="1.2"/>` + fold("M100 18 L100 82", 0.18);
    } else {
      s += `<path d="M74 20 Q100 28 126 20" fill="none" stroke="${type === "varsity" ? c : rib}" stroke-width="6"/>`;
    }
    if (type === "varsity" && o.print !== false) {
      s += `<path id="arc" d="M50 92 Q100 62 150 92" fill="none"/><text font-family="Impact, 'Arial Black', sans-serif" font-size="17" fill="${o.accent ?? "#EFEBE2"}" letter-spacing="1"><textPath href="#arc" startOffset="50%" text-anchor="middle">HALFSTITCH</textPath></text>`;
      s += txt(100, 150, "26", 40, o.accent ?? "#EFEBE2");
    } else if (o.print) {
      s += mark(100, hood ? 130 : 96, 24, printOn(c));
    }
    s += fold("M62 100 Q70 140 64 186", 0.1);
  }
  return s;
}

function jersey(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const a = o.accent ?? "#F5E400";
  const front = o.view === "front";
  let s = body(P.tee, c);
  // sublimated diagonal bands, clipped to the body
  s += `<g clip-path="url(#b)" opacity=".85">`;
  for (let i = -6; i < 10; i++) {
    const x = i * 26;
    s += `<path d="M${x} 240 L${x + 60} 0 L${x + 68} 0 L${x + 8} 240 Z" fill="${shade(c, 0.16)}" opacity=".55"/>`;
  }
  s += `<path d="M72 16 L40 24 Q22 40 4 64 L24 88 L42 76 Z" fill="${a}"/><path d="M128 16 L160 24 Q178 40 196 64 L176 88 L158 76 Z" fill="${a}"/>`;
  s += `<path d="M0 200 L200 170 L200 182 L0 212 Z" fill="${a}" opacity=".9"/>`;
  s += `</g>`;
  if (front) {
    s += `<path d="M76 16 L100 46 L124 16 Q100 28 76 16 Z" fill="${shade(c, -0.4)}"/><path d="M76 16 L100 46 L124 16" fill="none" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>`;
    if (o.print !== false) {
      s += mark(72, 70, 9, printOn(c)) + txt(130, 84, o.backNumber ?? "10", 22, printOn(c));
    }
  } else {
    s += `<path d="M76 16 Q100 26 124 16" fill="none" stroke="${a}" stroke-width="4"/>`;
    if (o.print !== false) {
      s += txt(100, 66, o.backName ?? "MEHTA", 18, printOn(c), 'letter-spacing="2"');
      s += txt(100, 150, o.backNumber ?? "10", 76, printOn(c), `stroke="${a}" stroke-width="2"`);
    }
  }
  s += fold("M62 100 Q72 150 64 208", 0.1);
  return s;
}

function tank(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const a = o.accent ?? "#EFEBE2";
  let s = body(P.tank, c);
  s += `<path d="M58 16 Q60 58 38 82 M142 16 Q140 58 162 82" fill="none" stroke="${a}" stroke-width="4"/>`;
  s += o.view === "front"
    ? `<path d="M74 14 Q100 48 126 14" fill="none" stroke="${a}" stroke-width="4"/>`
    : `<path d="M74 14 Q100 28 126 14" fill="none" stroke="${a}" stroke-width="4"/>`;
  s += `<path d="M36 214 Q100 222 164 214" fill="none" stroke="${a}" stroke-width="3"/>`;
  if (o.print !== false) {
    s += o.view === "front"
      ? txt(100, 100, "GRID", 22, a, 'letter-spacing="1"') + txt(100, 160, o.backNumber ?? "23", 56, a)
      : txt(100, 70, o.backName ?? "RAO", 18, a, 'letter-spacing="2"') + txt(100, 150, o.backNumber ?? "23", 70, a);
  }
  return s;
}

function shirt(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const edge = shade(c, -0.3);
  let s = body(P.shirt, c);
  s += `<path d="M5 190 L25 194 L24 208 L6 204 Z M195 190 L175 194 L176 208 L194 204 Z" fill="${shade(c, -0.06)}" stroke="${edge}" stroke-width=".8"/>`;
  if (o.view === "front") {
    s += `<path d="M100 26 L100 226" stroke="${edge}" stroke-width="1"/>` + stitch("M104 30 L104 224", shade(c, -0.45));
    for (let i = 0; i < 7; i++) s += `<circle cx="100" cy="${44 + i * 28}" r="2.2" fill="${shade(c, 0.6)}" stroke="${edge}" stroke-width=".5"/>`;
    s += `<path d="M100 22 L73 11 L69 31 L94 42 Z" fill="${shade(c, 0.04)}" stroke="${edge}" stroke-width="1"/><path d="M100 22 L127 11 L131 31 L106 42 Z" fill="${shade(c, 0.04)}" stroke="${edge}" stroke-width="1"/>`;
    s += `<path d="M114 72 L136 72 L136 96 L125 100 L114 96 Z" fill="none" stroke="${edge}" stroke-width="1"/>`;
    if (o.print) s += mark(125, 86, 6, shade(c, -0.55));
  } else {
    s += `<path d="M72 16 Q100 24 128 16 L128 22 Q100 30 72 22 Z" fill="${shade(c, 0.04)}" stroke="${edge}" stroke-width="1"/>`;
    s += `<path d="M50 44 Q100 56 150 44" fill="none" stroke="${edge}" stroke-width="1"/>` + fold("M100 58 L100 100", 0.12);
  }
  s += fold("M60 110 Q70 160 64 210", 0.1);
  return s;
}

function cap(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const edge = shade(c, -0.3);
  const brim = o.accent ?? shade(c, -0.12);
  let s = "";
  if (o.view === "front") {
    s += body("M38 160 Q36 74 100 66 Q164 74 162 160 Z", c);
    s += fold("M100 66 L100 158", 0.18) + fold("M100 66 Q70 90 64 158", 0.12) + fold("M100 66 Q130 90 136 158", 0.12);
    s += `<circle cx="100" cy="67" r="4" fill="${shade(c, -0.15)}"/>`;
    s += `<path d="M24 160 Q100 138 176 160 Q184 184 100 190 Q16 184 24 160 Z" fill="${brim}" stroke="${edge}" stroke-width="1.2"/>` + stitch("M34 164 Q100 146 166 164", shade(brim, -0.4));
    if (o.print !== false) s += mark(100, 118, 16, printOn(c));
  } else {
    s += body("M38 160 Q36 74 100 66 Q164 74 162 160 Z", c);
    s += `<path d="M78 160 Q78 126 100 124 Q122 126 122 160 Z" fill="${shade(c, -0.45)}"/><rect x="78" y="146" width="44" height="7" rx="2" fill="${shade(c, -0.2)}"/>`;
    s += fold("M100 66 L100 122", 0.18);
  }
  return s;
}

function tote(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  let s = `<path d="M70 96 Q68 26 100 26 Q132 26 130 96" fill="none" stroke="${shade(c, -0.15)}" stroke-width="7" stroke-linecap="round"/>`;
  s += body("M42 92 L158 92 L166 228 L34 228 Z", c);
  s += stitch("M44 100 L156 100", shade(c, -0.45));
  if (o.print !== false) s += mark(100, 156, 26, printOn(c)) + txt(100, 206, "HALFSTITCH", 12, printOn(c), 'letter-spacing="2"');
  return s;
}

function shorts(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const a = o.accent ?? "#F5E400";
  let s = body("M40 50 L160 50 L174 196 L112 202 L100 118 L88 202 L26 196 Z", c);
  s += `<path d="M40 50 L160 50 L161 64 L39 64 Z" fill="${shade(c, -0.15)}"/>`;
  s += `<path d="M30 140 L34 196 M170 140 L166 196" stroke="${a}" stroke-width="5"/>`;
  if (o.print !== false) s += txt(56, 184, "10", 18, printOn(c));
  return s;
}

function sock(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const a = o.accent ?? "#F5E400";
  let s = body("M78 18 L128 18 L128 148 Q128 168 148 178 L176 190 Q198 202 188 220 Q178 238 150 230 L94 210 Q78 202 78 182 Z", c);
  s += `<path d="M78 18 L128 18 L128 46 L78 46 Z" fill="${shade(c, -0.1)}"/>`;
  s += `<path d="M78 54 L128 54 M78 62 L128 62" stroke="${a}" stroke-width="4"/>`;
  s += `<path d="M150 230 Q172 234 186 222 Q190 206 176 192 L160 186 Q166 212 150 230 Z" fill="${shade(c, -0.12)}"/>`;
  for (let i = 0; i < 6; i++) s += fold(`M${84 + i * 8} 20 L${84 + i * 8} 44`, 0.12);
  return s;
}

function apron(o: GarmentArtOptions & { color: string; view: GarmentView }) {
  const c = o.color;
  const strap = o.accent ?? "#C9A46A";
  let s = `<path d="M70 24 Q100 -12 130 24" fill="none" stroke="${strap}" stroke-width="5"/>`;
  s += body("M70 22 L130 22 L130 62 Q150 70 162 92 L162 228 L38 228 L38 92 Q50 70 70 62 Z", c);
  s += `<path d="M38 96 Q20 110 14 140 M162 96 Q180 110 186 140" fill="none" stroke="${strap}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M60 150 L140 150 L140 196 L60 196 Z" fill="none" stroke="${shade(c, -0.3)}" stroke-width="1.2"/><path d="M100 150 L100 196" stroke="${shade(c, -0.3)}" stroke-width="1"/>`;
  if (o.print !== false) s += mark(100, 92, 14, printOn(c));
  return s;
}

/** Returns a complete SVG document string for a garment. */
export function garmentSvg(opts: GarmentArtOptions): string {
  const o = { view: "front" as GarmentView, print: true, ...opts };
  let inner = "";
  switch (o.kind) {
    case "tee": inner = tee(o); break;
    case "oversized": inner = tee(o, true); break;
    case "polo": inner = polo(o); break;
    case "cricket": inner = polo(o, true); break;
    case "hoodie":
    case "crewneck":
    case "zip":
    case "varsity": inner = longSleeve(o, o.kind); break;
    case "jersey": inner = jersey(o); break;
    case "tank": inner = tank(o); break;
    case "shirt": inner = shirt(o); break;
    case "cap": inner = cap(o); break;
    case "tote": inner = tote(o); break;
    case "shorts": inner = shorts(o); break;
    case "sock": inner = sock(o); break;
    case "apron": inner = apron(o); break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="400" height="480">${DEFS}${inner}</svg>`;
}

export function garmentDataUrl(opts: GarmentArtOptions) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(garmentSvg(opts))}`;
}
