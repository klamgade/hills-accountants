"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/small-business", label: "Small Business" },
  { href: "/tradies", label: "Tradies" },
  { href: "/smsf", label: "SMSF" },
  { href: "/property-investors", label: "Property Investors" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-500 shadow-lg shadow-navy-900/30"
          : "bg-navy-500/98 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center shadow-md group-hover:bg-gold-400 transition-colors">
              <span className="text-white font-bold text-xl leading-none">D</span>
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-base sm:text-lg">
                Duselis &amp; Co.
              </div>
              <div className="text-gold-400 text-[11px] font-medium tracking-wider uppercase">
                Chartered Accountants
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-gold-400 bg-white/10"
                    : "text-gray-200 hover:text-gold-400 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="tel:0296804766"
              className="flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors text-sm font-semibold"
            >
              <Phone size={15} />
              02 9680 4766
            </a>
            <Link
              href="/contact"
              className="bg-gold-500 hover:bg-gold-400 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-gold-500/30 animate-pulse-gold"
            >
              Book Free Chat
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden bg-navy-600 border-t border-navy-400/40 overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-5 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-gold-400 bg-white/10"
                  : "text-gray-200 hover:text-gold-400 hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-navy-400/40 space-y-3">
            <a
              href="tel:0296804766"
              className="flex items-center gap-2 text-gold-400 text-sm font-semibold px-4"
            >
              <Phone size={15} />
              02 9680 4766
            </a>
            <Link
              href="/contact"
              className="block w-full bg-gold-500 hover:bg-gold-400 text-white text-center px-5 py-3 rounded-xl font-semibold transition-colors"
            >
              Book Free Chat
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
