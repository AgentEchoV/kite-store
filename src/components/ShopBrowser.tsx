"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { applyFilters, type Filters, noFilters, readFilters, slugSkill, type Sort, SORTS, writeFilters } from "@/lib/filters";
import { type Kind, KINDS, type Product, products, SKILLS } from "@/lib/products";
import { describeWind, WIND_MAX } from "@/lib/wind";
import { ProductCard } from "./ProductCard";
import { Button } from "./ui";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export function Grid({ list }: { list: Product[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-11 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((p) => <li key={p.slug}><ProductCard product={p} heading="h2" /></li>)}
    </ul>
  );
}

export function ShopBrowser() {
  const query = useSearchParams().toString();
  const [f, setFilters] = useState(() => readFilters(new URLSearchParams(query)));
  const written = useRef(query);
  const timer = useRef<number>(undefined);

  // A link such as "Two-line" in the header changes the address while the list is already open.
  useEffect(() => {
    if (query === written.current) return;
    written.current = query;
    setFilters(readFilters(new URLSearchParams(query)));
  }, [query]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // The list answers at once; the address follows, and waits while the slider is still moving.
  const set = (patch: Partial<Filters>, wait = 0) => {
    const next = { ...f, ...patch };
    const write = () => {
      const search = writeFilters(next);
      written.current = new URLSearchParams(search).toString();
      window.history.replaceState(null, "", window.location.pathname + search);
    };
    setFilters(next);
    clearTimeout(timer.current);
    if (wait) timer.current = window.setTimeout(write, wait);
    else write();
  };
  const list = applyFilters(products, f);
  const active = f.kinds.length + f.skills.length + (f.wind === null ? 0 : 1);

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <details className="filters group self-start rounded-sm bg-white p-5 lg:sticky lg:top-6">
        <summary className="flex min-h-11 items-center justify-between font-semibold lg:hidden">
          Filters{active ? ` (${active})` : ""}
          <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="grid gap-7 max-lg:pt-5 sm:max-lg:grid-cols-3">
          <fieldset>
            <legend className="font-semibold">Kind</legend>
            {(Object.keys(KINDS) as Kind[]).map((k) => <Check key={k} label={KINDS[k]} checked={f.kinds.includes(k)} onChange={() => set({ kinds: toggle(f.kinds, k) })} />)}
          </fieldset>
          <fieldset>
            <legend className="font-semibold">Skill</legend>
            {SKILLS.map((s) => <Check key={slugSkill(s)} label={s} checked={f.skills.includes(s)} onChange={() => set({ skills: toggle(f.skills, s) })} />)}
          </fieldset>
          <fieldset>
            <legend className="font-semibold">Wind where you fly</legend>
            <Check label={f.wind === null ? "Use my wind" : `${f.wind} km/h, ${describeWind(f.wind).name}`} checked={f.wind !== null} onChange={() => set({ wind: f.wind === null ? 18 : null })} />
            {f.wind !== null && (
              <input type="range" className="wind" min={0} max={WIND_MAX} value={f.wind} onChange={(e) => set({ wind: Number(e.target.value) }, 200)} aria-label="Wind in km/h" aria-valuetext={`${f.wind} kilometers per hour, ${describeWind(f.wind).name}`} />
            )}
          </fieldset>
        </div>
      </details>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p aria-live="polite" data-testid="count">{list.length === 1 ? "1 kite" : `${list.length} kites`}{f.wind !== null && ` for ${f.wind} km/h`}</p>
          <div className="flex items-center gap-x-5">
            {active > 0 && <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={() => set({ ...noFilters, sort: f.sort })}>Clear filters</button>}
            <label className="flex items-center gap-2">
              <span className="max-xs:sr-only">Sort</span>
              <select value={f.sort} onChange={(e) => set({ sort: e.target.value as Sort })} className="min-h-11 rounded-md border border-ink/35 bg-white px-3">
                {(Object.keys(SORTS) as Sort[]).map((s) => <option key={s} value={s}>{SORTS[s]}</option>)}
              </select>
            </label>
          </div>
        </div>
        {list.length ? <Grid list={list} /> : (
          <div className="rounded-sm bg-white p-8 md:p-12">
            <h2 className="font-display text-2xl font-bold">No kite fits all of that</h2>
            <p className="mt-2 max-w-[48ch]">{f.wind !== null ? `At ${f.wind} km/h the choice is small. Try another wind, or drop one of the filters.` : "Drop one of the filters to see more."}</p>
            <Button className="mt-6" onClick={() => set({ ...noFilters, sort: f.sort })}>Clear filters</Button>
          </div>
        )}
      </div>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex min-h-11 items-center gap-3 lg:min-h-10">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-5 accent-ink" />
      {label}
    </label>
  );
}
