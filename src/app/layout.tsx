import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { site } from "@/content/site";
import { Sprite } from "@/components/brand/sprite";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#070B12",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js skip the CSS smooth scroll during route changes.
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      {/* Extensions such as Grammarly add attributes to <body> before hydration.
          This only ignores attribute differences on <body> itself, not its children. */}
      <body suppressHydrationWarning>
        <Sprite />
        {children}
      </body>
    </html>
  );
}
