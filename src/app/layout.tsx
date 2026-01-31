import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Smile Haven Dental | Your Trusted Local Dentist",
  description:
    "Premium dental care for the whole family. Experienced, gentle dentistry in a calm and welcoming environment.",
  keywords: [
    "dentist",
    "dental clinic",
    "dental care",
    "teeth cleaning",
    "invisalign",
    "veneers",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
