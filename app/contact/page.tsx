import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone, Mail, MapPin, Clock,
  ArrowRight, Briefcase, HardHat, Landmark, Home,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a free consultation with Duselis & Co. Chartered Accountants in Castle Hill. Call 02 9680 4766 or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy pt-[72px] pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-3">
            Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Let&apos;s have a{" "}
            <span className="text-gradient-gold">chat</span>
          </h1>
          <p className="text-navy-200 text-lg max-w-xl mx-auto">
            Book a free 30-minute consultation with a Chartered Accountant.
            No obligation, no sales pitch — just honest advice.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section-pad bg-gray-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <AnimateOnScroll direction="left" className="lg:col-span-2">
              <div className="space-y-6">
                {/* Contact card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h2 className="text-lg font-bold text-navy-500 mb-5">
                    Contact Details
                  </h2>
                  <div className="space-y-4">
                    <a href="tel:0296804766" className="flex items-start gap-3 group">
                      <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center shrink-0">
                        <Phone size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Phone</div>
                        <div className="text-navy-500 font-semibold group-hover:text-gold-600 transition-colors">
                          02 9680 4766
                        </div>
                      </div>
                    </a>

                    <a href="mailto:info@duselisandco.com.au" className="flex items-start gap-3 group">
                      <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center shrink-0">
                        <Mail size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Email</div>
                        <div className="text-navy-500 font-semibold group-hover:text-gold-600 transition-colors break-all">
                          info@duselisandco.com.au
                        </div>
                      </div>
                    </a>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center shrink-0">
                        <MapPin size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Location</div>
                        <div className="text-navy-500 font-semibold">Castle Hill, NSW 2154</div>
                        <div className="text-gray-400 text-sm">Hills District, Sydney</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center shrink-0">
                        <Clock size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Office Hours</div>
                        <div className="text-navy-500 font-semibold text-sm">Mon–Fri: 9:00am – 5:30pm</div>
                        <div className="text-gray-400 text-sm">Saturday: By appointment</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Services quick links */}
                <div className="bg-navy-500 rounded-2xl p-6 text-white">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
                    Who We Help
                  </h3>
                  <div className="space-y-2">
                    {[
                      { href: "/small-business",      icon: Briefcase, label: "Small Business Owners" },
                      { href: "/tradies",             icon: HardHat,   label: "Tradies" },
                      { href: "/smsf",                icon: Landmark,  label: "SMSF Trustees" },
                      { href: "/property-investors",  icon: Home,      label: "Property Investors" },
                    ].map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors group"
                      >
                        <l.icon size={15} className="text-gold-400 shrink-0" />
                        <span className="text-sm text-navy-100 group-hover:text-white transition-colors">
                          {l.label}
                        </span>
                        <ArrowRight size={13} className="ml-auto text-navy-400 group-hover:text-gold-400 transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Contact form */}
            <AnimateOnScroll direction="right" className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <ContactForm />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
