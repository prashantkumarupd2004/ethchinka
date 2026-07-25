import "./globals.css";
import { Playfair_Display, Jost } from "next/font/google";
import { CartProvider } from "@/components/CartContext";
import { WishlistProvider } from "@/components/WishlistContext";
import Navbar from "@/components/Navbar";
import NavSpacer from "@/components/NavSpacer";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  title: "AARAVAA — Luxury Indian Couture | Elevated Essentials",
  description:
    "AARAVAA — thoughtfully designed, beautifully crafted luxury Indian couture. Spring/Summer 2026 collection of elevated essentials for every moment that matters.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable}`}>
      <body className="font-sans">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <NavSpacer />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
