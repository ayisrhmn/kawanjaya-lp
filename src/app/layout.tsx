import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kawan Jaya | Konveksi Seragam Sekolah",
  description: "Produsen konveksi seragam sekolah berkualitas dan terpercaya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn("scroll-smooth", "antialiased", inter.variable, "font-sans", geist.variable)}>
      <body className="min-h-screen flex flex-col font-sans">{children}</body>
    </html>
  );
}
