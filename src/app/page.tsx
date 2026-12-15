import Link from "next/link";
import { Header } from "@/components/Header";
import { HomeSky } from "@/components/HomeSky";
import { Kite } from "@/components/Kite";
import { ProductCard } from "@/components/ProductCard";
import { Wrap } from "@/components/ui";
import { findProduct } from "@/lib/products";

const PEOPLE = [
  { who: "I have never flown one", then: "Take one that launches from your hand and forgives everything.", href: "/shop/?kind=first", link: "First kites", show: "petrel", color: 1 },
  { who: "I want people to look up", then: "Painted sails, boxes and trains of seven. They stand still and look good doing it.", href: "/shop/?kind=show", link: "Showpieces", show: "rook", color: 1 },
  { who: "I want to steer", then: "Two lines, two hands. Start with the soft one, it survives crashes.", href: "/shop/?kind=two-line", link: "Two-line kites", show: "swift", color: 0 },
];

export default function Home() {
  return (
    <>
      <Header overSky />
      <main id="main">
        <HomeSky>
          <section className="pt-20" aria-labelledby="who">
            <Wrap>
              <h2 id="who" className="font-display text-3xl font-bold [font-stretch:110%] md:text-4xl">Not sure where to start?</h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {PEOPLE.map((p) => {
                  const kite = findProduct(p.show)!;
                  return (
                    <li key={p.who} className="relative flex flex-col overflow-hidden rounded-sm bg-white p-6 md:min-h-80">
                      <p className="max-w-[16ch] font-display text-2xl leading-tight font-bold">{p.who}</p>
                      <p className="mt-3 max-w-[30ch] max-md:max-w-[22ch]">{p.then}</p>
                      <Link href={p.href} className="mt-6 self-start py-2 font-semibold underline decoration-2 underline-offset-4 after:absolute after:inset-0 hover:decoration-ripstop md:mt-auto">{p.link}</Link>
                      <Kite shape={kite.shape} sail={kite.colors[p.color].sail} className="pointer-events-none absolute -right-8 -bottom-8 w-40 rotate-12 md:w-48" />
                    </li>
                  );
                })}
              </ul>
            </Wrap>
          </section>
          <section className="pt-24" aria-labelledby="easy">
            <Wrap>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                <h2 id="easy" className="font-display text-3xl font-bold [font-stretch:110%] md:text-4xl">Up on the first try</h2>
                <Link href="/shop/" className="py-2 font-semibold underline decoration-2 underline-offset-4 hover:decoration-ripstop">All nine kites</Link>
              </div>
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                <ProductCard product={findProduct("petrel")!} />
                <ProductCard product={findProduct("brambling")!} />
                <ProductCard product={findProduct("skua")!} color={1} />
              </div>
            </Wrap>
          </section>
        </HomeSky>
      </main>
    </>
  );
}
