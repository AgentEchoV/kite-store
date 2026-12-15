import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { Header } from "@/components/Header";
import { Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[60vh] pt-10 md:pt-14"><Wrap><CartView /></Wrap></main>
    </>
  );
}
