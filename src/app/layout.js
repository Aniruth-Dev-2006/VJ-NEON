import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ShopifyHead from "./ShopifyHead";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VJ NEON | Custom LED Neon Signs",
  description: "Premium LED neon signs for homes, businesses, weddings, and events. Fast delivery and eco-friendly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <ShopifyHead />
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
