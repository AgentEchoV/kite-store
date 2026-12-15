import Link from "next/link";
import { money, priceFrom, type Product } from "@/lib/products";
import { skyOf } from "@/lib/wind";
import { Kite } from "./Kite";

/** The sky behind the kite is the sky it likes: pale for light wind, grey-blue for strong. */
export function ProductCard({ product: p, color = 0, heading: Heading = "h3" }: { product: Product; color?: number; heading?: "h2" | "h3" }) {
  const s = skyOf(p);
  return (
    <Link href={`/kites/${p.slug}/`} className="group block">
      <div className="overflow-hidden rounded-sm" style={{ background: `linear-gradient(${s.top}, ${s.low})` }}>
        <Kite shape={p.shape} sail={p.colors[color].sail} className="mx-auto aspect-square w-full max-w-96 p-[9%] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-2" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Heading className="font-display text-xl font-bold [font-stretch:110%] group-hover:underline group-hover:underline-offset-4">{p.name}</Heading>
        <p className="font-semibold tabular-nums">{p.sizes.length > 1 ? "from " : ""}{money(priceFrom(p))}</p>
      </div>
      <p className="mt-1 text-ink/80">{p.line}</p>
      <p className="mt-1 text-sm text-ink/75">{p.skill}. Wind from {p.wind[0]} to {p.wind[1]} km/h.</p>
    </Link>
  );
}
