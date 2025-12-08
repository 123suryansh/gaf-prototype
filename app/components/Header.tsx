"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/gaf-web-logo.webp"  // change to your logo file
            alt="GAF Logo"
            width={150}
            height={150}
          />
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-8">
          <Link
            href="/treks"
            className="text-[#0A3A60] font-medium hover:text-[#1E90FF] transition"
          >
            Explore Treks
          </Link>
        </nav>
      </div>
    </header>
  );
}
