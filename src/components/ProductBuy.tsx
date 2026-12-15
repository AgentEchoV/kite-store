"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useCart } from "@/lib/CartProvider";
import { FREE_DELIVERY_FROM } from "@/lib/cart";
import { money, type Product } from "@/lib/products";
import { describeWind } from "@/lib/wind";
import { Button, Quantity, Title } from "./ui";
import { ProductView, Swatch, type View, VIEWS } from "./Views";
import { WindScale } from "./WindScale";

export function ProductBuy({ product: p }: { product: Product }) {
  const { dispatch } = useCart();
  const id = useId();
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<View>("Front");
  const [added, setAdded] = useState("");

  const add = () => {
    dispatch({ type: "add", line: { slug: p.slug, color: color.id, size: size.id, qty } });
    setAdded(`${qty === 1 ? "" : `${qty} × `}${p.name} in ${color.name}${p.sizes.length > 1 ? `, ${size.name},` : ""} ${qty === 1 ? "is" : "are"} in your cart.`);
    setQty(1);
  };
  const option = "flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-ink/30 bg-white/50 px-3.5 transition-colors hover:border-ink has-checked:border-ink has-checked:bg-white has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt";

  return (
    <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div>
        <div className="aspect-square overflow-hidden rounded-sm md:max-lg:aspect-[4/3]" data-testid="main-view"><ProductView view={view} product={p} color={color} size={size} /></div>
        <div className="mt-3 grid grid-cols-4 gap-3" role="group" aria-label="Pictures">
          {VIEWS.map((v) => (
            <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)} className="group text-left text-sm">
              <span className="block aspect-square overflow-hidden rounded-sm outline-ink group-aria-pressed:outline-3 group-aria-pressed:outline-offset-2"><ProductView view={v} product={p} color={color} size={size} small /></span>
              <span className="mt-2 block group-aria-pressed:font-semibold">{v}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <Title>{p.name}</Title>
        <p className="mt-2 text-xl">{p.line}</p>
        <p className="mt-5 text-3xl font-semibold tabular-nums" data-testid="price">{money(size.price)}</p>

        <fieldset className="mt-7">
          <legend className="mb-2.5 font-semibold">Color: <span className="font-normal">{color.name}</span></legend>
          <div className="flex flex-wrap gap-2.5">
            {p.colors.map((c) => (
              <label key={c.id} className={option}>
                <input type="radio" name={`${id}-color`} className="sr-only" checked={c.id === color.id} onChange={() => { setColor(c); setAdded(""); }} />
                <Swatch sail={c.sail} />{c.name}
              </label>
            ))}
          </div>
        </fieldset>

        {p.sizes.length > 1 && (
          <fieldset className="mt-6">
            <legend className="mb-2.5 font-semibold">Size</legend>
            <div className="flex flex-wrap gap-2.5">
              {p.sizes.map((s) => (
                <label key={s.id} className={option}>
                  <input type="radio" name={`${id}-size`} className="sr-only" checked={s.id === size.id} onChange={() => { setSize(s); setAdded(""); }} />
                  {s.name}<span className="text-ink/75 tabular-nums">{money(s.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <Quantity qty={qty} onChange={setQty} name={p.name} />
          <Button className="min-w-52 flex-1" onClick={add}>Add to cart</Button>
        </div>
        <div role="status" className="min-h-14 pt-3">
          {added ? <p className="rise">{added} <Link href="/cart/" className="font-semibold underline underline-offset-4">Go to cart</Link></p>
            : <p className="text-ink/80">Free delivery from {money(FREE_DELIVERY_FROM)}.</p>}
        </div>

        <section className="mt-5 border-t border-ink/15 pt-6" aria-label="Wind">
          <h2 className="font-semibold">Flies from {p.wind[0]} to {p.wind[1]} km/h</h2>
          <WindScale range={p.wind} className="mt-3 h-3" />
          <div className="mt-1.5 flex justify-between text-sm text-ink/75 tabular-nums" aria-hidden="true"><span>0</span><span>25</span><span>50 km/h</span></div>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            <dt className="font-semibold">Go out when</dt><dd>{lower(describeWind(p.wind[0]).sign)}</dd>
            <dt className="font-semibold">Pack up when</dt><dd>{lower(describeWind(p.wind[1] + 1).sign)}</dd>
          </dl>
        </section>
      </div>
    </div>
  );
}

const lower = (s: string) => s[0].toLowerCase() + s.slice(1);
