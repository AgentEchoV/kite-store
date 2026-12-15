import { type Kind, KINDS, type Product, priceFrom, type Skill, SKILLS } from "./products";
import { fit, WIND_MAX } from "./wind";

export const SORTS = {
  featured: "Our order",
  "price-up": "Price, low to high",
  "price-down": "Price, high to low",
  light: "Lightest wind first",
} as const;
export type Sort = keyof typeof SORTS;

export interface Filters { kinds: Kind[]; skills: Skill[]; wind: number | null; sort: Sort }
export const noFilters: Filters = { kinds: [], skills: [], wind: null, sort: "featured" };

/** Filters live in the address bar, so a filtered list can be shared or reopened. */
export function readFilters(params: URLSearchParams): Filters {
  const list = (name: string) => (params.get(name) ?? "").split(",");
  const wind = params.get("wind");
  const kmh = wind === null || wind === "" ? NaN : Number(wind);
  const sort = params.get("sort") ?? "";
  return {
    kinds: list("kind").filter((k): k is Kind => Object.hasOwn(KINDS, k)),
    skills: SKILLS.filter((s) => list("skill").includes(slugSkill(s))),
    wind: Number.isFinite(kmh) ? Math.max(0, Math.min(WIND_MAX, Math.round(kmh))) : null,
    sort: Object.hasOwn(SORTS, sort) ? (sort as Sort) : "featured",
  };
}

export const slugSkill = (s: Skill) => s.toLowerCase().replaceAll(" ", "-");

export function writeFilters(f: Filters): string {
  const out: string[] = [];
  if (f.kinds.length) out.push(`kind=${f.kinds.join(",")}`);
  if (f.skills.length) out.push(`skill=${f.skills.map(slugSkill).join(",")}`);
  if (f.wind !== null) out.push(`wind=${f.wind}`);
  if (f.sort !== "featured") out.push(`sort=${f.sort}`);
  return out.length ? `?${out.join("&")}` : "";
}

export function applyFilters(all: Product[], f: Filters): Product[] {
  const list = all.filter(
    (p) =>
      (!f.kinds.length || f.kinds.includes(p.kind)) &&
      (!f.skills.length || f.skills.includes(p.skill)) &&
      (f.wind === null || fit(p, f.wind) === "flies"),
  );
  const by: Record<Sort, ((a: Product, b: Product) => number) | null> = {
    featured: null,
    "price-up": (a, b) => priceFrom(a) - priceFrom(b),
    "price-down": (a, b) => priceFrom(b) - priceFrom(a),
    light: (a, b) => a.wind[0] - b.wind[0],
  };
  const order = by[f.sort];
  return order ? list.toSorted(order) : list;
}
