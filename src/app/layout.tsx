import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.tuandat.space"),
  title: "Nguyen Dinh Tuan Dat | Java Backend Developer",
  description:
    "Portfolio of Nguyễn Đình Tuấn Đạt — Software Engineering student specializing in Java 21/25, Spring Boot, event-driven architecture, concurrency control, and AWS/Azure cloud infrastructure.",
  openGraph: {
    title: "Nguyen Dinh Tuan Dat | Java Backend Developer",
    description:
      "Production Java/Spring Boot backends, event-driven RAG platforms, multi-tenant container control planes, and Multi-AZ cloud deployments.",
    url: "https://portfolio.tuandat.space",
    siteName: "Tuan Dat Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyen Dinh Tuan Dat — Java Backend & Distributed Systems Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyen Dinh Tuan Dat | Java Backend Developer",
    description:
      "Production Java/Spring Boot backends, event-driven architecture, concurrency control, and AWS/Azure cloud deployments.",
    images: ["/og-image.png"],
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
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
