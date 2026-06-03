import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Duselis & Co. | Chartered Accountants Castle Hill",
    template: "%s | Duselis & Co. Chartered Accountants",
  },
  description:
    "Castle Hill's trusted Chartered Accountants. Specialist accounting for small business owners, tradies, SMSF trustees and property investors in the Hills District.",
  keywords:
    "accountant castle hill, chartered accountant hills district, tradie accountant sydney, small business accountant, SMSF accountant, property investor tax",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
