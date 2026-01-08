import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Inter is fine, or we can look for "Outfit" or similar if we want more Swiss style, but Inter is standard.
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "Sébastien Pousaz | Swiss Insurance Broker",
  description: "Courtier en assurances indépendant : Vie, LPP, RC, Santé. Expertise et proximité en Suisse.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.variable} min-h-screen bg-background font-sans antialiased text-foreground flex flex-col`}>
        <Navbar />
        <main className="flex-grow pt-20">
          {/* pt-20 adds padding for the fixed navbar */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
