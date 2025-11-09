import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AnimatedCursor from "@/components/AnimatedCursor";
import SessionProvider from "@/components/SessionProvider";
// FullCalendar CSS will be loaded dynamically in the component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displaySerif = DM_Serif_Display({
  variable: "--font-serif",
  weight: ["400"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MannMitra",
  description:
    "Your anonymous mental wellness space — safe, calm, and community-driven.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable} ${inter.variable} antialiased bg-[color:var(--background)] text-[color:var(--foreground)]`}>
        <SessionProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <AnimatedCursor />
        </SessionProvider>
      </body>
    </html>
  );
}
