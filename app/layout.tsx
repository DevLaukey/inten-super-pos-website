import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "./components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inten Super POS - Smart Sales & Inventory Management for Kenyan Businesses",
  description: "Modern POS system designed for Kenyan SMEs and retail businesses. Cloud-based sales, inventory, and reporting solutions with free training.",
  keywords: ["POS system Kenya", "retail software", "inventory management", "business software Kenya", "SME solutions"],
  openGraph: {
    title: "Inten Super POS - Smart Sales Management",
    description: "Modern POS system for Kenyan businesses",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Analytics />
        {children}
      </body>
    </html>
  );
}
