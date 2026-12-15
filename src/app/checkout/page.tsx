import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { Header } from "@/components/Header";
import { Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[60vh] pt-10 md:pt-14"><Wrap><CheckoutForm /></Wrap></main>
    </>
  );
}
