import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://in-hand-salary-calculator-india.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "India In-Hand Salary Calculator | Old vs New Regime (FY 2024-25)",
  description:
    "Calculate monthly in-hand salary in India with PF, professional tax, and standard deduction. Compare old vs new tax regime and download PDF/CSV reports.",
  keywords: [
    "in-hand salary calculator India",
    "new tax regime",
    "old tax regime",
    "take home pay",
    "salary calculator FY 2024-25",
    "income tax calculator India",
  ],
  openGraph: {
    title: "India In-Hand Salary Calculator (FY 2024-25) | Old vs New Regime",
    description:
      "Interactive take-home calculator with PF, PT, standard deduction, and instant PDF/CSV exports.",
    url: siteUrl,
    siteName: "India In-Hand Salary Calculator",
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "India In-Hand Salary Calculator | Old vs New Regime",
    description:
      "Plan your salary take-home with PF, PT, and tax slabs for FY 2024-25.",
  },
  alternates: {
    canonical: siteUrl,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "India In-Hand Salary Calculator",
              url: siteUrl,
              applicationCategory: "FinanceApplication",
              operatingSystem: "Web",
              description:
                "Interactive Indian in-hand salary calculator comparing old vs new tax regimes with PDF/CSV export.",
            }),
          }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
