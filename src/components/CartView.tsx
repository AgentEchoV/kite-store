"use client";

import Link from "next/link";
import { useState } from "react";
import { type Line, lineKey, resolveLine } from "@/lib/cart";
import { useCart } from "@/lib/CartProvider";
import { money } from "@/lib/products";
import { Totals } from "./Summary";
import { LinkButton, Quantity, Title } from "./ui";
import { ProductView } from "./Views";

export function CartView() {
  const { cart, ready, dispatch } = useCart();
  const [removed, setRemoved] = useState<{ line: Line; index: number } | null>(null);
  if (!ready) return <Title>Your cart</Title>;

  const undo = removed && (
    <p role="status" className="rise mb-5 flex flex-wrap items-center gap-x-4 rounded-sm bg-white px-5 py-2">
      {resolveLine(removed.line)?.product.name} is out of the cart.
      <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={() => { dispatch({ type: "restore", ...removed }); setRemoved(null); }}>Put it back</button>
    </p>
  );

  if (!cart.lines.length) {
    return (
      <>
        <Title>Your cart is empty</Title>
        <div className="mt-6">{undo}</div>
        <p className="max-w-[46ch] text-lg">Start with the wind. Set it on the home page and see what flies today.</p>
        <div className="mt-7 flex flex-wrap gap-3"><LinkButton href="/">Set the wind</LinkButton><LinkButton href="/shop/" tone="line">All kites</LinkButton></div>
      </>
    );
  }

  return (
    <>
      <Title>Your cart</Title>
      <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          {undo}
          <ul className="border-t border-ink/15">
            {cart.lines.map((line, index) => {
              const item = resolveLine(line);
              if (!item) return null;
              const { product: p, color, size } = item, key = lineKey(line);
              return (
                <li key={key} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-5 border-b border-ink/15 py-5 md:grid-cols-[8rem_minmax(0,1fr)_auto]" data-testid="line">
                  <div className="aspect-square overflow-hidden rounded-sm"><ProductView view="Front" product={p} color={color} size={size} small /></div>
                  <div>
                    <Link href={`/kites/${p.slug}/`} className="font-display text-xl font-bold underline-offset-4 hover:underline">{p.name}</Link>
                    <p className="mt-1 text-ink/80">{color.name}, {size.name}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                      <Quantity qty={line.qty} name={p.name} onChange={(qty) => dispatch({ type: "quantity", key, qty })} />
                      <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => { dispatch({ type: "remove", key }); setRemoved({ line, index }); }} aria-label={`Remove ${p.name}, ${color.name}`}>Remove</button>
                    </div>
                  </div>
                  <p className="text-lg font-semibold tabular-nums max-md:col-start-2 max-md:mt-2 md:text-right">{money(size.price * line.qty)}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <aside className="self-start rounded-sm bg-white p-6 lg:sticky lg:top-6" aria-label="Order summary">
          <h2 className="mb-4 text-xl font-semibold">Order summary</h2>
          <Totals cart={cart} />
          <LinkButton href="/checkout/" className="mt-6 w-full">Check out</LinkButton>
          <Link href="/shop/" className="mt-2 block py-2 text-center underline underline-offset-4">Keep looking</Link>
        </aside>
      </div>
    </>
  );
}
