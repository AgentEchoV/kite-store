"use client";

import Link from "next/link";
import { countItems } from "@/lib/cart";
import { useCart } from "@/lib/CartProvider";
import { Wrap } from "./ui";

export function Header({ overSky = false }: { overSky?: boolean }) {
  const { cart, ready } = useCart();
  const n = ready ? countItems(cart) : 0;
  const link = "rounded-sm py-2 font-medium underline-offset-4 hover:underline";
  return (
    <header className={overSky ? "absolute inset-x-0 top-0 z-30" : "relative z-30 border-b border-ink/10"}>
      <Wrap className="flex h-18 items-center gap-3.5 xs:gap-5 md:gap-9">
        <Link href="/" className="mr-auto flex items-center gap-2 font-display text-xl xs:text-2xl font-extrabold [font-stretch:125%]">
          <svg viewBox="0 0 20 28" className="h-7" aria-hidden="true">
            <path d="M10 0 20 10 10 24 0 10Z" fill="var(--color-ripstop)" />
            <path d="M10 0V24L0 10Z" fill="var(--color-ink)" />
          </svg>
          Curlew
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 md:gap-8">
          <Link href="/shop/" className={`${link} whitespace-nowrap`}><span className="max-xs:hidden">All kites</span><span className="xs:hidden">Kites</span></Link>
          <Link href="/shop/?kind=first" className={`${link} max-md:hidden`}>First kites</Link>
          <Link href="/shop/?kind=two-line" className={`${link} max-md:hidden`}>Two-line</Link>
        </nav>
        <Link href="/cart/" className="flex min-h-11 items-center gap-2 rounded-md border border-ink/35 px-3 font-semibold xs:px-4 hover:border-ink hover:bg-white/60" aria-label={`Cart, ${n} ${n === 1 ? "item" : "items"}`}>
          Cart
          {n > 0 && <span key={n} className="badge grid h-6 min-w-6 place-items-center rounded-full bg-ripstop px-1.5 text-sm text-white tabular-nums" data-testid="badge">{n}</span>}
        </Link>
      </Wrap>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-ink py-12 text-mist">
      <Wrap className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-xl">
          <p className="font-display text-2xl font-extrabold [font-stretch:125%]">Curlew</p>
          <p className="mt-3 text-mist/85">This is a concept store built for a portfolio. The shop and the kites are invented, and nothing here is for sale. Every kite is drawn in code.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
          <Link className="py-2 underline-offset-4 hover:underline" href="/shop/">All kites</Link>
          <Link className="py-2 underline-offset-4 hover:underline" href="/cart/">Cart</Link>
          <a className="py-2 underline-offset-4 hover:underline" href="https://github.com/AgentEchoV/kite-store">Source code</a>
        </nav>
      </Wrap>
    </footer>
  );
}
