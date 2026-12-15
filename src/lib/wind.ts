import type { Product } from "./products";

export const WIND_MAX = 50;

// Beaufort scale, with the land signs people use when they have no meter.
const SCALE: [number, string, string][] = [
  [1, "calm", "Smoke rises straight up."],
  [5, "light air", "Smoke drifts, flags do not move."],
  [11, "light breeze", "You feel it on your face."],
  [19, "gentle breeze", "Leaves and small twigs keep moving."],
  [28, "moderate breeze", "Loose paper blows away."],
  [38, "fresh breeze", "Small trees sway."],
  [49, "strong breeze", "Umbrellas turn inside out."],
  [Infinity, "near gale", "Walking into it is hard work."],
];

export function describeWind(kmh: number) {
  const row = SCALE.find(([top]) => kmh <= top)!;
  return { name: row[1], sign: row[2] };
}

export const mph = (kmh: number) => Math.round(kmh * 0.6214);

export type Fit = "flies" | "too light" | "too strong";

export function fit(product: Product, kmh: number): Fit {
  if (kmh < product.wind[0]) return "too light";
  if (kmh > product.wind[1]) return "too strong";
  return "flies";
}

/** 0 at the light end of the kite's range, 1 at the strong end */
export function lift(product: Product, kmh: number) {
  const [a, b] = product.wind;
  return Math.max(0, Math.min(1, (kmh - a) / (b - a)));
}

type RGB = [number, number, number];
const SKIES: [number, RGB, RGB][] = [
  [0, [219, 234, 240], [246, 239, 222]],
  [14, [160, 207, 230], [229, 241, 243]],
  [28, [118, 178, 212], [206, 228, 236]],
  [50, [126, 155, 174], [190, 205, 212]],
];

/** Sky colours for a wind: pale and still when calm, grey when it blows. */
export function sky(kmh: number): { top: string; low: string } {
  const i = Math.max(1, SKIES.findIndex(([w]) => kmh <= w));
  const [w0, t0, l0] = SKIES[i - 1];
  const [w1, t1, l1] = SKIES[i];
  const t = Math.max(0, Math.min(1, (kmh - w0) / (w1 - w0)));
  const mix = (a: RGB, b: RGB) => `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(" ")})`;
  return { top: mix(t0, t1), low: mix(l0, l1) };
}

/** The sky a kite is shown against: the middle of its own wind range. */
export const skyOf = (p: Product) => sky((p.wind[0] + p.wind[1]) / 2);
export const skyStyle = (kmh: number) => {
  const s = sky(kmh);
  return { background: `linear-gradient(${s.top}, ${s.low})` };
};
