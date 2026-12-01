import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Portfolio van Alexander Bultynck, student en aspirant softwareontwikkelaar.";

export const metadata: Metadata = {
  title: {
    default: "Home | Portfolio",
    template: "%s | Portfolio",
  },
  description,
  openGraph: {
    title: "Home | Portfolio",
    description,
    type: "website",
    locale: "nl_BE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-gray-900">
        <Header />
        {children}
      </body>
    </html>
  );
}
