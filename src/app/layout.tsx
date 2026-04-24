import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "StackedAI — Trustworthy AI for Real-World Operations",
    template: "%s | StackedAI",
  },
  description:
    "StackedAI builds governed AI systems for reporting, operational memory, and decision support — starting with construction and the built environment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy text-gray-200 antialiased">
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
