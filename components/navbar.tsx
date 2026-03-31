"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* MAIN NAV */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-20">
          {/* LEFT - LOGO */}
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/logo.png" // or "/asana_logo_clean.svg"
                alt="Asana Soul"
                width={180}
                height={60}
                className="h-20 w-auto"
                priority
              />
            </Link>
          </div>

          {/* CENTER - NAV LINKS */}
          <div className="hidden md:flex justify-center items-center gap-10">
            <Link
              href="/"
              className="text-sm tracking-wide hover:text-accent transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="text-sm tracking-wide hover:text-accent transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-sm tracking-wide hover:text-accent transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm tracking-wide hover:text-accent transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* RIGHT - ICONS */}
          <div className="flex justify-end items-center gap-6">
            <button className="p-2 hover:text-accent transition-colors">
              <Search className="h-5 w-5" />
            </button>

            <button className="p-2 relative hover:text-accent transition-colors">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] text-accent-foreground flex items-center justify-center font-medium">
                0
              </span>
            </button>

            {/* MOBILE MENU */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4 text-center">
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/shop" onClick={() => setIsMenuOpen(false)}>
                Shop
              </Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>

              <div className="flex justify-center items-center gap-6 pt-4 border-t border-border">
                <Search className="h-5 w-5" />
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
