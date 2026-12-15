import { findProduct } from "./products";

export interface Line { slug: string; color: string; size: string; qty: number }
export interface Cart { lines: Line[] }

export type CartAction =
  | { type: "add"; line: Line }
  | { type: "quantity"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "restore"; line: Line; index: number }
  | { type: "load"; lines: Line[] }
  | { type: "clear" };

export const MAX_QTY = 10;
export const FREE_DELIVERY_FROM = 80;
export const DELIVERY = { standard: 6, express: 14 } as const;
export type DeliveryMethod = keyof typeof DELIVERY;

export const emptyCart: Cart = { lines: [] };
/** The same kite in another colour or size is a separate line. */
export const lineKey = (l: Omit<Line, "qty">) => `${l.slug}/${l.color}/${l.size}`;
const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.round(n)));

export function cartReducer(cart: Cart, action: CartAction): Cart {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.line);
      const known = cart.lines.some((l) => lineKey(l) === key);
      return {
        lines: known
          ? cart.lines.map((l) => (lineKey(l) === key ? { ...l, qty: clamp(l.qty + action.line.qty) } : l))
          : [...cart.lines, { ...action.line, qty: clamp(action.line.qty) }],
      };
    }
    case "quantity":
      return { lines: cart.lines.map((l) => (lineKey(l) === action.key ? { ...l, qty: clamp(action.qty) } : l)) };
    case "remove":
      return { lines: cart.lines.filter((l) => lineKey(l) !== action.key) };
    case "restore":
      return { lines: cart.lines.toSpliced(action.index, 0, action.line) };
    case "load":
      return { lines: action.lines };
    case "clear":
      return emptyCart;
  }
}

/** Looks a line up in the catalogue. Returns null when the product, colour or size no longer exists. */
export function resolveLine(line: Omit<Line, "qty">) {
  const product = findProduct(line.slug);
  const color = product?.colors.find((c) => c.id === line.color);
  const size = product?.sizes.find((s) => s.id === line.size);
  return product && color && size ? { product, color, size } : null;
}

/** Saved carts can be old or edited by hand, so everything read back is checked. */
export function parseSaved(raw: string | null): Line[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];
    const lines = new Map<string, Line>();
    for (const item of data as Partial<Line>[]) {
      if (!item || typeof item.qty !== "number" || !Number.isFinite(item.qty)) continue;
      const line = { slug: String(item.slug), color: String(item.color), size: String(item.size), qty: clamp(item.qty) };
      if (resolveLine(line)) lines.set(lineKey(line), line);
    }
    return [...lines.values()];
  } catch {
    return [];
  }
}

export const countItems = (cart: Cart) => cart.lines.reduce((n, l) => n + l.qty, 0);
export const subtotal = (cart: Cart) =>
  cart.lines.reduce((sum, l) => sum + (resolveLine(l)?.size.price ?? 0) * l.qty, 0);

export function deliveryCost(sum: number, method: DeliveryMethod = "standard") {
  if (sum === 0) return 0;
  return method === "standard" && sum >= FREE_DELIVERY_FROM ? 0 : DELIVERY[method];
}
