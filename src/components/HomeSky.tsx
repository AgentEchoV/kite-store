"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { describeWind, fit, lift, mph, sky, WIND_MAX } from "@/lib/wind";
import { Kite } from "./Kite";
import { LinkButton, Wrap } from "./ui";
import { WindScale } from "./WindScale";

const START = 18;

// Where each kite hangs when it flies: x and y in percent of the sky, for wide and narrow screens, then its width.
const LANES: Record<string, { wide: [number, number]; narrow: [number, number]; size: string }> = {
  wren: { wide: [60, 17], narrow: [26, 46], size: "clamp(84px, 14vw, 230px)" },
  rook: { wide: [78, 27], narrow: [57, 50], size: "clamp(70px, 10.5vw, 180px)" },
  dunlin: { wide: [93, 27], narrow: [86, 47], size: "clamp(80px, 12vw, 200px)" },
  petrel: { wide: [64, 47], narrow: [17, 64], size: "clamp(88px, 14vw, 230px)" },
  swift: { wide: [50, 69], narrow: [45, 70], size: "clamp(84px, 13vw, 220px)" },
  brambling: { wide: [89, 66], narrow: [72, 67], size: "clamp(70px, 10vw, 170px)" },
  plover: { wide: [32, 72], narrow: [28, 83], size: "clamp(80px, 12vw, 200px)" },
  fulmar: { wide: [74, 73], narrow: [89, 74], size: "clamp(62px, 9vw, 150px)" },
  skua: { wide: [13, 74], narrow: [61, 85], size: "clamp(70px, 10vw, 165px)" },
};
// Soft kites hang from a bridle, so their line ends below the cloth. Share of the kite's width.
const BRIDLE: Record<string, number> = { skua: 0.43, plover: 0.47 };
const GROUND = 97;

const ROW = "grid grid-cols-[3rem_5.8rem_minmax(0,1fr)] items-center gap-3 md:grid-cols-[4rem_9rem_minmax(0,1fr)_9rem] md:gap-6";

const height = (slug: string, kmh: number, wide: boolean) => {
  const p = products.find((x) => x.slug === slug)!;
  const lane = LANES[slug][wide ? "wide" : "narrow"][1];
  return fit(p, kmh) === "flies" ? lane + 4 - lift(p, kmh) * 8 : GROUND;
};

// On the sand the kites lie in a row, in the same order from left to right as in the air.
const slots = (wide: boolean) => {
  const key = wide ? "wide" : "narrow", order = Object.keys(LANES).sort((a, b) => LANES[a][key][0] - LANES[b][key][0]);
  return Object.fromEntries(order.map((slug, i) => [slug, (wide ? 8 : 9) + (i * (wide ? 86 : 83)) / (order.length - 1)]));
};
const SLOTS = { wide: slots(true), narrow: slots(false) };
/** tilt is 0 in the air and 1 on the ground */
const across = (slug: string, wide: boolean, tilt: number) => {
  const key = wide ? "wide" : "narrow", air = LANES[slug][key][0];
  return air + (SLOTS[key][slug] - air) * tilt;
};

/** Headline width follows the wind: narrow when calm, stretched when it blows. */
const stretch = (kmh: number) => `${Math.round(72 + (kmh / WIND_MAX) * 46)}%`;

export function HomeSky({ children }: { children: ReactNode }) {
  const [wind, setWind] = useState(START);
  const { name, sign } = describeWind(wind);
  const up = products.filter((p) => fit(p, wind) === "flies");
  const s = sky(wind);
  const article = name === "light air" || name === "calm" ? "" : "a ";

  return (
    <>
      <section className="relative flex min-h-[max(100svh,44rem)] flex-col overflow-hidden" aria-label="Find a kite for your wind">
        <div className="relative flex-1" style={{ background: `linear-gradient(${s.top}, ${s.low})` }}>
          <Wrap className="relative z-20 pt-26 md:pt-32 pointer-events-none">
            <h1 className="font-display text-[clamp(1.4rem,7.5vw,2.6rem)] md:text-[clamp(2.4rem,4.7vw,4.6rem)] leading-[1.02] font-extrabold">
              <span className="block [font-stretch:95%]">What flies in</span>
              <span className="block whitespace-nowrap transition-[font-stretch] duration-500" style={{ fontStretch: stretch(wind) }}>{article}{name}?</span>
            </h1>
            <p className="mt-4 max-w-[34ch] text-lg leading-snug md:mt-6 md:text-xl">Move the wind. The kites that suit it go up, the rest wait on the sand.</p>
          </Wrap>
          <Sky wind={wind} />
        </div>

        <div className="relative z-20 bg-sand">
          <Wrap className="grid gap-x-12 gap-y-4 pt-6 pb-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <label htmlFor="wind" className="flex flex-wrap items-baseline gap-x-4">
                <span className="font-display text-2xl font-bold tabular-nums [font-stretch:105%]">{wind} km/h <span className="text-lg font-medium">({mph(wind)} mph)</span></span>
                <span className="max-md:basis-full">{sign}</span>
              </label>
              <input id="wind" type="range" className="wind mt-2" min={0} max={WIND_MAX} value={wind} onChange={(e) => setWind(Number(e.target.value))} aria-valuetext={`${wind} kilometers per hour, ${name}`} />
            </div>
            {up.length ? (
              <LinkButton href={`/shop/?wind=${wind}`} className="md:min-w-64">{up.length === 1 ? "See the one that flies" : `See the ${up.length} that fly`}</LinkButton>
            ) : (
              <LinkButton href="/shop/" className="md:min-w-64">{wind < 10 ? "Nothing flies. See all kites" : "Too strong. See all kites"}</LinkButton>
            )}
          </Wrap>
        </div>
      </section>

      {children}

      <section className="mt-24" aria-labelledby="by-wind">
        <Wrap>
          <h2 id="by-wind" className="font-display text-3xl font-bold [font-stretch:110%] md:text-4xl">Every kite, by the wind it needs</h2>
          <p className="mt-3 max-w-[60ch]">The red line is the wind you set at the top of the page: {wind} km/h. Change it here if you like.</p>
          <div className={`${ROW} mt-4`}>
            {/* the handle is 30px wide, so the slider sticks out by half of that to match the bars */}
            <input type="range" className="wind col-start-3 -ml-[15px] w-[calc(100%+30px)]" min={0} max={WIND_MAX} value={wind} onChange={(e) => setWind(Number(e.target.value))} aria-label="Wind" aria-valuetext={`${wind} kilometers per hour, ${name}`} />
          </div>
          <ul className="border-t border-ink/15">
            {products.toSorted((a, b) => a.wind[0] - b.wind[0]).map((p) => {
              const flies = fit(p, wind) === "flies";
              return (
                <li key={p.slug} className="border-b border-ink/15">
                  <Link href={`/kites/${p.slug}/`} className={`group ${ROW} py-2`}>
                    <Kite shape={p.shape} sail={p.colors[0].sail} className={`size-12 transition-opacity md:size-16 ${flies ? "" : "opacity-35"}`} />
                    <span className={`font-display text-lg font-bold group-hover:underline group-hover:underline-offset-4 ${flies ? "" : "text-ink/75"}`}>{p.name}</span>
                    <WindScale range={p.wind} now={wind} color={flies ? "var(--color-ink)" : "rgb(22 40 58 / .35)"} />
                    <span className="text-right tabular-nums max-md:sr-only">{p.wind[0]} to {p.wind[1]} km/h</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Wrap>
      </section>
    </>
  );
}

/** Kites, their lines and the people holding them. Positions are written straight to the DOM on every frame. */
function Sky({ wind }: { wind: number }) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const target = useRef(wind);
  const wake = useRef<() => void>(() => {});

  useEffect(() => { target.current = wind; wake.current(); }, [wind]);

  useEffect(() => {
    const root = box.current!, overlay = svg.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = products.map((p, i) => ({
      p, i,
      kite: root.querySelector<HTMLElement>(`[data-kite="${p.slug}"]`)!,
      line: overlay.querySelector<SVGPathElement>(`[data-line="${p.slug}"]`)!,
      person: overlay.querySelector<SVGGElement>(`[data-person="${p.slug}"]`)!,
      y: NaN, v: 0, tilt: 0,
    }));
    let w = 0, h = 0, frame = 0, last = 0, clock = 0, seen = true;

    const draw = (dt: number) => {
      const wide = w >= 768, kmh = target.current;
      clock += dt * (0.5 + kmh / 22);
      for (const it of items) {
        const goal = height(it.p.slug, kmh, wide), flying = goal < GROUND;
        if (Number.isNaN(it.y) || still.matches) { it.y = goal; it.v = 0; it.tilt = flying ? 0 : 1; }
        // a soft spring: light kites answer first
        const pull = 9 - it.i * 0.45;
        // small fixed steps keep the speed the same on slow screens
        for (let left = dt; left > 0; left -= 0.016) {
          const step = Math.min(left, 0.016);
          it.v += ((goal - it.y) * pull - it.v * 4.6) * step;
          it.y += it.v * step;
        }
        it.tilt += ((flying ? 0 : 1) - it.tilt) * Math.min(1, dt * 3);

        const air = still.matches ? 0 : 1 - it.tilt;
        const sx = Math.sin(clock * 1.1 + it.i * 1.9) * 7 * air;
        const sy = Math.sin(clock * 1.7 + it.i * 2.3) * 4 * air;
        const turn = Math.sin(clock * 1.3 + it.i) * 3.2 * air + it.tilt * (it.i % 2 ? 62 : -58);
        const x = (across(it.p.slug, wide, it.tilt) / 100) * w + sx;
        const y = (Math.min(it.y, GROUND + 1) / 100) * h + sy;
        it.kite.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${turn}deg) scale(${1 - it.tilt * (wide ? 0.28 : 0.42)})`;

        // The wind blows to the right, so the flyer stands to the left of the kite.
        const reach = it.kite.offsetWidth;
        const px = Math.max(8, x - sx - reach * (0.55 + it.tilt * 0.1)), py = h - 4;
        const hx = px + 5, hy = py - 24, slack = 14 + it.tilt * 20;
        it.person.setAttribute("transform", `translate(${px} ${py})`);
        const ky = y + (BRIDLE[it.p.slug] ?? 0) * reach;
        it.line.setAttribute("d", `M${hx},${hy}Q${(hx + x) / 2 + 12},${Math.max(hy, ky) - Math.abs(hy - ky) * 0.35 + slack * 0.2} ${x},${ky}`);
        it.line.style.opacity = String(0.55 - it.tilt * 0.55);
      }
    };

    const tick = (t: number) => {
      const dt = Math.min(0.25, (t - last) / 1000 || 0.016);
      last = t;
      draw(dt);
      frame = seen && !still.matches ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!w) return;
      if (still.matches) draw(0.016);
      else if (!frame && seen) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    wake.current = start;

    const size = new ResizeObserver(([e]) => {
      w = e.contentRect.width; h = e.contentRect.height;
      overlay.setAttribute("viewBox", `0 0 ${w} ${h}`);
      draw(0.001);
      root.dataset.live = "";
      start();
    });
    size.observe(root);
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) start(); });
    view.observe(root);
    still.addEventListener("change", start);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); still.removeEventListener("change", start); };
  }, []);

  return (
    <div ref={box} className="sky absolute inset-0 z-10">
      <svg ref={svg} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        {products.map((p, i) => (
          <g key={p.slug}>
            <path data-line={p.slug} fill="none" stroke="#16283a" strokeWidth="1" />
            <g data-person={p.slug}>
              {/* a small person, one arm on the line */}
              <path d="M-3,6L-1,-8L3,6M0,-7V-18M0,-16L5,-24M0,-15L-4,-8" fill="none" stroke="#16283a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0,-8V-17" stroke={p.colors[0].sail[i % 2 ? 2 : 0]} strokeWidth="5" strokeLinecap="round" />
              <circle cy="-22.5" r="3.1" fill="#16283a" />
            </g>
          </g>
        ))}
      </svg>
      {products.map((p) => {
        const down = fit(p, START) === "flies" ? 0 : 1;
        const at = {
          "--xw": across(p.slug, true, down), "--yw": height(p.slug, START, true),
          "--xn": across(p.slug, false, down), "--yn": height(p.slug, START, false),
          width: LANES[p.slug].size,
        } as CSSProperties;
        const state = fit(p, wind);
        return (
          <Link key={p.slug} href={`/kites/${p.slug}/`} data-kite={p.slug} className="sky-kite group" style={at} aria-label={`${p.name}: ${state === "flies" ? "flies in this wind" : `the wind is ${state}`}`}>
            <Kite shape={p.shape} sail={p.colors[0].sail} className="w-full" />
            <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 rounded-sm bg-white px-2 py-0.5 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{p.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
