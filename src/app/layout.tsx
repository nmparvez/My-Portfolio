import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nadimuiux.vercel.app"),
  title: "Nadim Mahmud Parvez — AI-First Product Designer (UX/UI)",
  description:
    "AI-first Product Designer with 4+ years turning complex enterprise workflows into simple products — HRMS, ERP, SaaS and field-ops for ActionAid, BSRM, Edotco and Sheba.",
  openGraph: {
    title: "Nadim Mahmud Parvez — AI-First Product Designer (UX/UI)",
    description: "Turning complex enterprise workflows into simple products.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="font-sans bg-bg text-ink">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
