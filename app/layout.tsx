import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GAF Adventure Foundation",
  description: "Explore upcoming treks and outdoor adventures.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
        {/* ✅ HEADER SHOWS ON ALL PAGES */}
        <Header />

        {/* ✅ PAGE CONTENT */}
        <div className="pt-20"> {/* Adds space so content doesn't hide behind header */}
          {children}
        </div>

      </body>
    </html>
  );
}
