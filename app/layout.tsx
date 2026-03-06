import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sweaty Man Lawn Care | Professional Lawn Care & Landscaping in Austell, GA",
  description: "Professional lawn care and landscaping services in Austell, GA. Mowing, weeding, pine straw, yard cleanup, and landscaping installations. 5+ years in business, 4.5 stars. Call (404) 437-9417 for a free quote.",
  keywords: "lawn care, landscaping, Austell GA, mowing, yard cleanup, pine straw, Marietta, Smyrna, Douglasville",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
