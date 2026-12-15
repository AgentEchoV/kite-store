import type { Metadata } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import { Cloth } from "@/components/Kite";
import { Footer } from "@/components/Header";
import { CartProvider } from "@/lib/CartProvider";
import "./globals.css";

const head = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-head" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: "Curlew: kites for the wind you have", template: "%s, Curlew" },
  description: "A concept kite store. Set the wind, see which kites fly, pick one and walk through the cart and checkout.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
        <Cloth />
        <CartProvider>
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
