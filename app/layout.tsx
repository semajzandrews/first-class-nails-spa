import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://first-class-nails-spa.vercel.app"),
  title: "First Class Nails & Spa | The Lacquer Room, South Orange NJ",
  description:
    "A South Orange nail studio where color is the craft. Hand-painted manicures, deluxe pedicures, gel and acrylic, threading, waxing and a short massage at 129 South Orange Ave. Walk-ins welcome.",
  openGraph: {
    title: "First Class Nails & Spa | South Orange Village",
    description:
      "Color is the craft. Hand-painted nail artistry, deluxe pedicures and spa care on South Orange Avenue.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "First Class Nails & Spa | South Orange",
    description:
      "Color is the craft. Hand-painted nail artistry in South Orange Village.",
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
          href="https://api.fontshare.com/v2/css?f[]=tanker@400&f[]=author@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
