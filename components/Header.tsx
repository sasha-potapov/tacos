"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About & Delivery" },
];

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ocean-100 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-500 font-display text-lg font-bold text-white">
            AT
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ocean-900">
            Austin&apos;s best tacos
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-body text-sm font-medium text-charcoal sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ocean-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/cart"
          className="relative flex items-center gap-2 rounded-full border border-ocean-200 bg-white px-4 py-2 font-body text-sm font-semibold text-ocean-800 shadow-sm transition-colors hover:border-ocean-400"
        >
          <span aria-hidden="true">🌊</span>
          <span className="hidden sm:inline">Your order</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-chili-500 px-1.5 text-xs font-bold text-white">
            {totalItems}
          </span>
        </Link>
      </div>

      {/* Mobile nav */}
      <nav className="flex items-center justify-center gap-6 border-t border-ocean-100 px-4 py-2 font-body text-sm font-medium text-charcoal sm:hidden">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-ocean-600">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
