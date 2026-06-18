import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://first-class-nails-spa.vercel.app"),
  title: "First Class Nails & Spa | South Orange Nail Artistry Since 2011",
  description:
    "A South Orange nail studio fourteen years in the making. Hand-painted manicures, deluxe pedicures, threading, waxing and massage at 129 South Orange Ave. Walk-ins welcome.",
  openGraph: {
    title: "First Class Nails & Spa | South Orange",
    description:
      "Fourteen years of small, perfect things. Hand-painted nail artistry in the heart of South Orange Village.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "First Class Nails & Spa | South Orange",
    description:
      "Fourteen years of small, perfect things. South Orange nail artistry.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=zodiak@300,400,700,701&f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
