import type { Metadata } from "next";
import Link from "next/link";
import {
  HardHat, CheckCircle, ArrowRight, Phone,
  Car, Wrench, FileText, DollarSign,
  BarChart3, Users, ChevronDown, TrendingUp,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Accountants for Tradies",
  description:
    "Specialist accounting for tradies in Castle Hill and the Hills District. We speak your language — utes, tools, subcontractors and tax made simple.",
};

const services = [
  { icon: FileText,   title: "Sole Trader & Company Tax",      desc: "Tax returns for sole traders, partnerships and companies — lodged correctly with every legitimate deduction claimed." },
  { icon: Car,        title: "Vehicle & Equipment Deductions", desc: "Utes, vans, trailers, tools — we know exactly what you can claim and how to maximise those deductions legally." },
  { icon: Users,      title: "Subcontractor Management",       desc: "PAYG withholding, taxable payments annual reports (TPAR), and contractor agreements done right." },
  { icon: BarChart3,  title: "BAS & GST",                      desc: "Quarterly BAS lodged on time every time. We handle the ATO so you can stay on the tools." },
  { icon: DollarSign, title: "Cash Flow Planning",             desc: "Tradie income is often lumpy — we help you manage it so you're never caught short at tax time or in the quiet periods." },
  { icon: TrendingUp, title: "Business Growth Advice",         desc: "Ready to scale? We'll help you think through staffing, structures and finances as your trade business grows." },
];

const deductions = [
  "Work vehicle (ute, van, trailer)",
  "Hand tools and power tools",
  "Work boots, hi-vis, safety gear",
  "Fuel, tolls and parking",
  "Phone and internet (work use)",
  "Trade licences and registrations",
  "Union fees and subscriptions",
  "Home office expenses",
  "Sunscreen and sun protection",
  "Training and upskilling costs",
];

const faqs = [
  {
    q: "Can I claim my ute as a tax deduction?",
    a: "Yes — if you use it for work. The amount you can claim depends on your logbook records and how much of the use is work-related. We'll help you set up a logbook and maximise the deduction.",
  },
  {
    q: "I get paid cash — do I still need to declare it?",
    a: "Yes. All income must be declared regardless of how it's paid. The ATO has sophisticated data-matching tools. We'll help you stay compliant and avoid the headaches of an audit.",
  },
  {
    q: "What's a TPAR and do I need to lodge one?",
    a: "A Taxable Payments Annual Report (TPAR) is required if you pay subcontractors and operate in certain industries (building, cleaning, IT, etc.). We'll let you know if you need one and lodge it for you.",
  },
  {
    q: "I'm behind on my BAS — what should I do?",
    a: "Don't panic. We can get you back on track with the ATO, negotiate payment plans if needed, and put systems in place so it never happens again.",
  },
  {
    q: "Should I operate as a sole trader or set up a company?",
    a: "It depends on your income level, liability exposure and growth plans. We'll walk you through the pros and cons and recommend what's right for your situation.",
  },
];

export default function TradiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-tradie pt-[72px] pb-20 text-white overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gold-300 font-medium mb-6">
              <HardHat size={13} />
              Accounting for Tradies
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              We speak your language —{" "}
              <span className="text-gradient-gold">utes, tools &amp; tax</span>
            </h1>
            <p className="text-navy-100 text-lg leading-relaxed mb-8 max-w-2xl">
              Plumber, sparky, builder, landscaper or concretor — we&apos;re the
              Hills District accountants who understand how tradie businesses
              actually work, and we&apos;ll make sure you claim every dollar
              you&apos;re entitled to.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
                Book a Free Chat <ArrowRight size={18} />
              </Link>
              <a href="tel:0296804766" className="btn-outline text-base px-7 py-3.5">
                <Phone size={18} /> 02 9680 4766
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              What We Do For Tradies
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              From the ute to the ledger
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Everything a trade business needs — tax, BAS, vehicles, subcontractors
              and cash flow — handled by people who actually understand your industry.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:bg-white transition-all duration-300 h-full">
                  <div className="w-11 h-11 bg-gold-500 rounded-xl flex items-center justify-center mb-4">
                    <s.icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-navy-500 text-base mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Deductions */}
      <section className="section-pad bg-gold-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimateOnScroll direction="left">
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
                Common Tradie Deductions
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-5">
                Are you claiming everything you can?
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Most tradies miss out on deductions simply because they don&apos;t know
                what they can claim. We do. Here&apos;s a snapshot of what we look for
                every year.
              </p>
              <Link href="/contact" className="btn-outline-navy">
                Find Out What You Can Claim <ArrowRight size={16} />
              </Link>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="grid grid-cols-2 gap-3">
                {deductions.map((d, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-white rounded-xl p-3.5 shadow-sm border border-gold-100">
                    <CheckCircle size={15} className="text-gold-500 shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{d}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container-max max-w-3xl">
          <AnimateOnScroll className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">FAQs</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500">
              Tradie tax questions answered
            </h2>
          </AnimateOnScroll>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AnimateOnScroll key={i} delay={i * 60}>
                <details className="group bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-navy-500 hover:text-gold-600 transition-colors">
                    {faq.q}
                    <ChevronDown size={18} className="text-gold-500 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad gradient-navy text-white">
        <div className="container-max text-center">
          <AnimateOnScroll>
            <Wrench size={40} className="text-gold-400 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Stop leaving money on the table
            </h2>
            <p className="text-navy-200 text-lg max-w-xl mx-auto mb-8">
              Book a free chat and find out exactly what you&apos;ve been missing.
              No jargon, no lock-in — just straight talk from local accountants
              who know tradies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Book Free Chat <ArrowRight size={18} />
              </Link>
              <a href="tel:0296804766" className="btn-outline text-base px-8 py-4">
                <Phone size={18} /> 02 9680 4766
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
