"use client";

import { type Cart, type DeliveryMethod, deliveryCost, FREE_DELIVERY_FROM, subtotal } from "@/lib/cart";
import { money } from "@/lib/products";

export function Totals({ cart, method }: { cart: Cart; method?: DeliveryMethod }) {
  const sum = subtotal(cart), delivery = deliveryCost(sum, method), missing = FREE_DELIVERY_FROM - sum;
  return (
    <>
      <dl className="grid grid-cols-[1fr_auto] gap-y-2.5 tabular-nums">
        <dt>Kites</dt><dd className="text-right">{money(sum)}</dd>
        <dt>{method === "express" ? "Express delivery" : "Delivery"}</dt><dd className="text-right">{delivery ? money(delivery) : "Free"}</dd>
        <dt className="mt-2 border-t border-ink/15 pt-4 text-xl font-semibold">Total</dt>
        <dd className="mt-2 border-t border-ink/15 pt-4 text-right text-xl font-semibold" data-testid="total">{money(sum + delivery)}</dd>
      </dl>
      {missing > 0 && method !== "express" && <p className="mt-3 text-ink/80">Add {money(missing)} more and standard delivery is free.</p>}
    </>
  );
}
