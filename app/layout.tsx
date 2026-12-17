import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gomugam Retreat | Luxury Backwater Sanctuary in Kumarakom, Kerala",
  description:
    "A private architectural sanctuary on the Vembanad peninsula in Kumarakom, Kerala. Heritage laterite and Burma teak suites, classical Ayurveda, coastal gastronomy, and quiet backwater voyages.",
  keywords: [
    "luxury resort Kerala",
    "Kumarakom backwater retreat",
    "Gomugam Retreat",
    "Ayurveda sanctuary Kerala",
    "private pool villa Kumarakom",
  ],
  openGraph: {
    title: "Gomugam Retreat | Luxury Backwater Sanctuary, Kerala",
    description:
      "Discover a secluded sanctuary of laterite, Burma teak, and still backwaters along Kerala's Vembanad peninsula.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-forest focus:text-ivory focus:px-5 focus:py-3 focus:text-xs focus:tracking-[0.2em] focus:uppercase"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
