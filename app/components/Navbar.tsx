"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";
import Link from "next/link";

const Navbar = () => {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-5 bg-primary shadow-sm">
      {/* Brand */}
      <div className="px-2">
        <Link
          href="#home"
          className="font-semibold text-xl italic text-secondary tracking-wide"
        >
          Kopi Santuy
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-6 px-12">
        {["home", "about", "product"].map((section) => (
          <a
            key={section}
            href={`#${section}`}
            className="transition-transform hover:translate-y-1 hover:text-secondary uppercase text-sm font-medium tracking-widest text-secondary/70"
          >
            {section}
          </a>
        ))}
      </nav>

      {/* Right: Cart + Hamburger */}
      <div className="flex items-center gap-4 px-2">
        {/* Cart */}
        <Link href="#product" className="relative" aria-label="Cart">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7h12.8M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent text-secondary text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-secondary transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-secondary transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-secondary transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-primary border-t border-secondary/10 flex flex-col items-center gap-5 py-6 md:hidden shadow-lg">
          {["home", "about", "product"].map((section) => (
            <Link
              key={section}
              href={`#${section}`}
              onClick={() => setMenuOpen(false)}
              className="uppercase text-sm font-semibold tracking-widest text-secondary/80 hover:text-secondary"
            >
              {section}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
