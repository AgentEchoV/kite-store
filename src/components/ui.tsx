import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { MAX_QTY } from "@/lib/cart";

const look = {
  solid: "bg-ink text-white hover:bg-cobalt active:translate-y-px",
  line: "border border-ink/35 text-ink hover:border-ink hover:bg-white/60",
};
const base = "inline-flex min-h-12 items-center justify-center rounded-md px-6 text-base font-semibold transition-colors disabled:pointer-events-none disabled:opacity-45";

export const Button = ({ tone = "solid", className = "", ...rest }: ComponentProps<"button"> & { tone?: keyof typeof look }) => (
  <button type="button" className={`${base} ${look[tone]} ${className}`} {...rest} />
);
export const LinkButton = ({ tone = "solid", className = "", ...rest }: ComponentProps<typeof Link> & { tone?: keyof typeof look }) => (
  <Link className={`${base} ${look[tone]} ${className}`} {...rest} />
);

export const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[82rem] px-5 md:px-10 ${className}`}>{children}</div>
);

export const Title = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h1 className={`font-display text-4xl leading-[1.05] font-bold [font-stretch:110%] md:text-5xl ${className}`}>{children}</h1>
);

/** Minus, number, plus. `name` goes into the button labels for screen readers. */
export function Quantity({ qty, onChange, name }: { qty: number; onChange: (qty: number) => void; name: string }) {
  const btn = "grid size-11 place-items-center text-xl transition-colors hover:bg-ink/8 disabled:opacity-30 rounded-md";
  return (
    <div className="inline-flex items-center rounded-md border border-ink/30" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" className={btn} disabled={qty <= 1} onClick={() => onChange(qty - 1)} aria-label={`One ${name} fewer`}>−</button>
      <output className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{qty}</output>
      <button type="button" className={btn} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)} aria-label={`One ${name} more`}>+</button>
    </div>
  );
}
