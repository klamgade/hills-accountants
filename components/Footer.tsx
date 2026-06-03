import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, ArrowRight } from "lucide-react";

const services = [
  { href: "/small-business", label: "Small Business Owners" },
  { href: "/tradies", label: "Tradies" },
  { href: "/smsf", label: "SMSF" },
  { href: "/property-investors", label: "Property Investors" },
];

export default function Footer() {
  return (
    <footer className="gradient-navy text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-1">
                Ready to sort your finances?
              </h3>
              <p className="text-navy-200 text-sm">
                Book a free, no-obligation chat with a Chartered Accountant today.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="tel:0296804766"
                className="flex items-center gap-2 text-gold-400 hover:text-gold-300 font-semibold transition-colors whitespace-nowrap"
              >
                <Phone size={16} />
                02 9680 4766
              </a>
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-400 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg whitespace-nowrap flex items-center gap-2"
              >
                Book Free Chat <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <div>
                <div className="font-bold text-base">Duselis &amp; Co.</div>
                <div className="text-gold-400 text-xs tracking-wider uppercase">
                  Chartered Accountants
                </div>
              </div>
            </div>
            <p className="text-navy-200 text-sm leading-relaxed mb-5">
              Your local Hills District accountants. CA qualified, all work
              done in-house, and always a real person to speak to.
            </p>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-navy-200 hover:text-gold-400 transition-colors text-sm"
            >
              <ExternalLink size={16} />
              Follow on Facebook
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-400 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-navy-200 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-400 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/contact", label: "Contact Us" },
                { href: "/contact#book", label: "Book a Free Chat" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-navy-200 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gold-400 mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-navy-200">
                <Phone size={15} className="text-gold-500 mt-0.5 shrink-0" />
                <a href="tel:0296804766" className="hover:text-white transition-colors">
                  02 9680 4766
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-200">
                <Mail size={15} className="text-gold-500 mt-0.5 shrink-0" />
                <a
                  href="mailto:info@duselisandco.com.au"
                  className="hover:text-white transition-colors"
                >
                  info@duselisandco.com.au
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-200">
                <MapPin size={15} className="text-gold-500 mt-0.5 shrink-0" />
                <span>Castle Hill, NSW 2154<br />Hills District, Sydney</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-300">
          <span>
            &copy; {new Date().getFullYear()} Duselis &amp; Co. Chartered Accountants. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <span>Member of Chartered Accountants ANZ</span>
            <span>&bull;</span>
            <span>Certificate of Public Practice</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
