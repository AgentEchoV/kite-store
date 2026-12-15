import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Grid, ShopBrowser } from "@/components/ShopBrowser";
import { Title, Wrap } from "@/components/ui";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "All kites" };

export default function Shop() {
  return (
    <>
      <Header />
      <main id="main" className="pt-10 md:pt-14">
        <Wrap>
          <Title>All kites</Title>
          <p className="mt-3 mb-10 max-w-[56ch]">The sky behind each kite shows the wind it likes. Pale means light wind, dark means a strong one.</p>
          {/* The full list is in the HTML; filters from the address are applied once the page is live. */}
          <Suspense fallback={<div className="lg:pl-[18rem]"><Grid list={products} /></div>}>
            <ShopBrowser />
          </Suspense>
        </Wrap>
      </main>
    </>
  );
}
