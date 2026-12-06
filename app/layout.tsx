import type { Metadata } from "next";
import { Poppins, VT323 } from "next/font/google";
import "./globals.css";
import { NextAuthProvider } from "@/components/providers/NextAuthProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "Grafene | Engineering Connected Software Ecosystems",
    template: "%s | Grafene",
  },
  description:
    "Grafene is a technology organization building unified software products and digital infrastructure—powering Gravitas, Teamlane, and Grafene Auth.",
  keywords: [
    "Grafene",
    "Grafene.in",
    "Gravitas",
    "Teamlane",
    "Grafene Auth",
    "Software Ecosystem",
    "Technology Organization",
  ],
  authors: [{ name: "Grafene", url: "https://grafene.in" }],
  creator: "Grafene",
  publisher: "Grafene",
  metadataBase: new URL("https://grafene.in"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Grafene | Engineering Connected Software Ecosystems",
    description:
      "Technology organization building scalable software products, collaborative workspaces, and unified identity infrastructure.",
    url: "https://grafene.in",
    siteName: "Grafene",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grafene | Engineering Connected Software Ecosystems",
    description:
      "Technology organization building unified software products—Gravitas, Teamlane, and Grafene Auth.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${vt323.variable}`}>
      <body className="antialiased bg-[#09090b] text-white selection:bg-[#FF4B33] selection:text-white min-h-screen">
        <NextAuthProvider>{children}</NextAuthProvider>
      </body>
    </html>
  );
}
