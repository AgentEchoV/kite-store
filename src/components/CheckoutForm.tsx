"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { DELIVERY, type DeliveryMethod, deliveryCost, lineKey, resolveLine, subtotal } from "@/lib/cart";
import { useCart } from "@/lib/CartProvider";
import { money } from "@/lib/products";
import { Totals } from "./Summary";
import { Button, LinkButton, Title } from "./ui";
import { ProductView } from "./Views";

const FIELDS = {
  email: { label: "Email", type: "email", auto: "email", wide: true, check: (v: string) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter a full email address, like anna@example.com.") },
  name: { label: "Full name", type: "text", auto: "name", wide: true, check: (v: string) => (v ? "" : "Enter the name for the parcel.") },
  street: { label: "Street and number", type: "text", auto: "street-address", wide: true, check: (v: string) => (v ? "" : "Enter the street and house number.") },
  postcode: { label: "Postcode", type: "text", auto: "postal-code", wide: false, check: (v: string) => (v ? "" : "Enter the postcode.") },
  city: { label: "City", type: "text", auto: "address-level2", wide: false, check: (v: string) => (v ? "" : "Enter the city.") },
} as const;
type Field = keyof typeof FIELDS;
const names = Object.keys(FIELDS) as Field[];

export function CheckoutForm() {
  const { cart, ready, dispatch } = useCart();
  const [values, setValues] = useState<Record<Field, string>>({ email: "", name: "", street: "", postcode: "", city: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [method, setMethod] = useState<DeliveryMethod>("standard");
  const [done, setDone] = useState<{ name: string; total: number } | null>(null);
  const form = useRef<HTMLFormElement>(null), thanks = useRef<HTMLDivElement>(null);

  useEffect(() => { if (done) { window.scrollTo(0, 0); thanks.current?.focus(); } }, [done]);

  if (done) {
    return (
      <div ref={thanks} tabIndex={-1} className="outline-none">
        <Title>That is the whole route, {done.name.split(" ")[0]}</Title>
        <p className="mt-4 max-w-[52ch] text-lg">In a real shop your {money(done.total)} order would now go to payment. This is a demo, so no order was placed, nothing was charged and your details were not sent or saved anywhere.</p>
        <LinkButton href="/" className="mt-7">Back to the wind</LinkButton>
      </div>
    );
  }
  if (!ready) return <Title>Checkout</Title>;
  if (!cart.lines.length) {
    return (
      <>
        <Title>Nothing to check out yet</Title>
        <p className="mt-4 text-lg">Put a kite in the cart first.</p>
        <LinkButton href="/shop/" className="mt-7">All kites</LinkButton>
      </>
    );
  }

  const check = (f: Field) => FIELDS[f].check(values[f].trim());
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = Object.fromEntries(names.map((f) => [f, check(f)]).filter(([, m]) => m)) as Partial<Record<Field, string>>;
    setErrors(found);
    const first = names.find((f) => found[f]);
    if (first) { form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus(); return; }
    const sum = subtotal(cart);
    setDone({ name: values.name.trim(), total: sum + deliveryCost(sum, method) });
    dispatch({ type: "clear" });
  };

  return (
    <>
      <Title>Checkout</Title>
      <p className="mt-3">A demo checkout: nothing you type leaves this page.</p>
      <form ref={form} noValidate onSubmit={submit} className="mt-9 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="grid content-start gap-10">
          <fieldset>
            <legend className="mb-4 font-display text-2xl font-bold [font-stretch:110%]">Where should it go?</legend>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {names.map((f) => {
                const d = FIELDS[f], error = errors[f];
                return (
                  <div key={f} className={d.wide ? "col-span-2" : "max-xs:col-span-2"}>
                    <label htmlFor={f} className="mb-1.5 block font-semibold">{d.label}</label>
                    <input id={f} name={f} type={d.type} autoComplete={d.auto} value={values[f]}
                      onChange={(e) => { setValues({ ...values, [f]: e.target.value }); if (error) setErrors({ ...errors, [f]: undefined }); }}
                      onBlur={() => { if (values[f]) setErrors((all) => ({ ...all, [f]: check(f) || undefined })); }}
                      aria-invalid={!!error} aria-describedby={error ? `${f}-error` : undefined}
                      className="min-h-12 w-full rounded-md border border-ink/40 bg-white px-4 text-base aria-invalid:border-2 aria-invalid:border-ripstop" />
                    {error && <p id={`${f}-error`} className="mt-1.5 font-medium text-[#a82413]">{error}</p>}
                  </div>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-4 font-display text-2xl font-bold [font-stretch:110%]">How fast?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {([["standard", "Standard", "3 to 5 working days"], ["express", "Express", "Next working day"]] as const).map(([m, title, when]) => (
                <label key={m} className="flex items-start gap-3 rounded-md border border-ink/30 bg-white/50 p-4 has-checked:border-ink has-checked:bg-white has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt">
                  <input type="radio" name="delivery" className="mt-1 size-5 accent-ink" checked={method === m} onChange={() => setMethod(m)} />
                  <span className="flex-1"><span className="block font-semibold">{title}</span>{when}</span>
                  <span className="font-semibold tabular-nums">{deliveryCost(subtotal(cart), m) ? money(DELIVERY[m]) : "Free"}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="self-start rounded-sm bg-white p-6 lg:sticky lg:top-6" aria-label="Your order">
          <div className="mb-4 flex items-baseline justify-between"><h2 className="text-xl font-semibold">Your order</h2><Link href="/cart/" className="py-1 underline underline-offset-4">Change</Link></div>
          <ul className="mb-5 grid gap-3">
            {cart.lines.map((line) => {
              const item = resolveLine(line);
              if (!item) return null;
              return (
                <li key={lineKey(line)} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3">
                  <span className="aspect-square overflow-hidden rounded-sm"><ProductView view="Front" product={item.product} color={item.color} size={item.size} small /></span>
                  <span><span className="block font-semibold">{line.qty > 1 && `${line.qty} × `}{item.product.name}</span><span className="text-sm text-ink/80">{item.color.name}, {item.size.name}</span></span>
                  <span className="tabular-nums">{money(item.size.price * line.qty)}</span>
                </li>
              );
            })}
          </ul>
          <Totals cart={cart} method={method} />
          <Button type="submit" className="mt-6 w-full">Finish the demo order</Button>
        </aside>
      </form>
    </>
  );
}
