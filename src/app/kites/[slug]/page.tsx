import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";
import { Wrap } from "@/components/ui";
import { findProduct, KINDS, type Product, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProduct((await params).slug);
  return p ? { title: p.name, description: p.story } : {};
}

// Closest in wind range first, so "similar" means it flies on the same days.
const middle = (p: Product) => (p.wind[0] + p.wind[1]) / 2;
const similarTo = (p: Product) =>
  products.filter((x) => x !== p).toSorted((a, b) => Math.abs(middle(a) - middle(p)) - Math.abs(middle(b) - middle(p))).slice(0, 3);

export default async function KitePage({ params }: Props) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  const facts = [["Frame", p.frame], ["Sail", p.sailcloth], ["Skill", p.skill], ["Lines", p.kind === "two-line" ? "Two" : "One"]];

  return (
    <>
      <Header />
      <main id="main" className="pt-5 md:pt-7">
        <Wrap>
          <nav aria-label="You are here" className="mb-5">
            <Link href="/shop/" className="inline-block py-2 underline underline-offset-4">All kites</Link> <span aria-hidden="true">/</span>{" "}
            <Link href={`/shop/?kind=${p.kind}`} className="inline-block py-2 underline underline-offset-4">{KINDS[p.kind]}</Link>
          </nav>
          <ProductBuy product={p} />
          <div className="mt-16 grid gap-x-14 gap-y-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <section>
              <h2 className="font-display text-2xl font-bold [font-stretch:110%]">How it flies</h2>
              <p className="mt-3 max-w-[58ch] text-lg leading-relaxed">{p.story}</p>
              <dl className="mt-7 grid max-w-xl grid-cols-[6rem_1fr] gap-y-2.5">
                {facts.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink/75">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold [font-stretch:110%]">In the bag</h2>
              <ul className="mt-3 divide-y divide-ink/15 border-y border-ink/15">{p.inTheBag.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>
            </section>
          </div>
          <section className="mt-20" aria-labelledby="similar">
            <h2 id="similar" className="font-display text-3xl font-bold [font-stretch:110%]">Flies on the same days</h2>
            <div className="mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{similarTo(p).map((x) => <ProductCard key={x.slug} product={x} />)}</div>
          </section>
        </Wrap>
      </main>
    </>
  );
}
