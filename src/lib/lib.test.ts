import { describe, expect, it } from "vitest";
import { cartReducer, countItems, deliveryCost, emptyCart, lineKey, MAX_QTY, parseSaved, subtotal } from "./cart";
import { applyFilters, noFilters, readFilters, writeFilters } from "./filters";
import { findProduct, products } from "./products";
import { describeWind, fit } from "./wind";

const petrel = { slug: "petrel", color: "lagoon", size: "160", qty: 1 };

describe("cart", () => {
  it("adds to the same line for the same colour and size, and keeps others apart", () => {
    let cart = cartReducer(emptyCart, { type: "add", line: petrel });
    cart = cartReducer(cart, { type: "add", line: { ...petrel, qty: 2 } });
    cart = cartReducer(cart, { type: "add", line: { ...petrel, size: "220" } });
    expect(cart.lines.map((l) => l.qty)).toEqual([3, 1]);
    expect(countItems(cart)).toBe(4);
    expect(subtotal(cart)).toBe(48 * 3 + 66);
  });
  it("keeps quantities between 1 and the maximum", () => {
    let cart = cartReducer(emptyCart, { type: "add", line: { ...petrel, qty: 99 } });
    expect(cart.lines[0].qty).toBe(MAX_QTY);
    cart = cartReducer(cart, { type: "quantity", key: lineKey(petrel), qty: 0 });
    expect(cart.lines[0].qty).toBe(1);
  });
  it("puts a removed line back in its place", () => {
    const rook = { slug: "rook", color: "noon", size: "120", qty: 1 };
    const cart = { lines: [petrel, rook] };
    const without = cartReducer(cart, { type: "remove", key: lineKey(petrel) });
    expect(without.lines).toEqual([rook]);
    expect(cartReducer(without, { type: "restore", line: petrel, index: 0 })).toEqual(cart);
  });
  it("drops broken or outdated saved lines", () => {
    expect(parseSaved("not json")).toEqual([]);
    expect(parseSaved(null)).toEqual([]);
    expect(parseSaved('{"a":1}')).toEqual([]);
    expect(parseSaved(JSON.stringify([petrel, null, { ...petrel, slug: "gone" }, { ...petrel, qty: "2" }]))).toEqual([petrel]);
  });
  it("charges delivery by order size and method", () => {
    expect([deliveryCost(0), deliveryCost(79), deliveryCost(80), deliveryCost(200, "express")]).toEqual([0, 6, 0, 14]);
  });
});

describe("filters", () => {
  it("survive a trip through the address bar", () => {
    const f = { kinds: ["first" as const], skills: ["Some practice" as const], wind: 18, sort: "price-up" as const };
    expect(readFilters(new URLSearchParams(writeFilters(f)))).toEqual(f);
  });
  it("ignore nonsense in the address", () => {
    expect(readFilters(new URLSearchParams("kind=toString,x&wind=abc&sort=constructor"))).toEqual(noFilters);
    expect(readFilters(new URLSearchParams("wind=900")).wind).toBe(50);
  });
  it("filter by wind and sort by price", () => {
    const list = applyFilters(products, { ...noFilters, wind: 4, sort: "price-up" });
    expect(list.map((p) => p.slug)).toEqual(["wren"]);
    const prices = applyFilters(products, { ...noFilters, sort: "price-up" }).map((p) => Math.min(...p.sizes.map((s) => s.price)));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

describe("wind", () => {
  it("knows when a kite flies", () => {
    const p = findProduct("fulmar")!;
    expect([fit(p, 17), fit(p, 18), fit(p, 45), fit(p, 46)]).toEqual(["too light", "flies", "flies", "too strong"]);
  });
  it("names the wind", () => {
    expect([0, 18, 50].map((w) => describeWind(w).name)).toEqual(["calm", "gentle breeze", "near gale"]);
  });
});
