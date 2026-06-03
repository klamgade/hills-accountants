import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark, CheckCircle, ArrowRight, Phone,
  FileText, Shield, BarChart3, ClipboardList,
  TrendingUp, ChevronDown, Star,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "SMSF Accounting & Administration",
  description:
    "SMSF setup, administration, compliance and tax returns for trustees in Castle Hill and the Hills District. Chartered Accountants keeping your fund on track.",
};

const services = [
  { icon: Landmark,     title: "SMSF Setup & Establishment",   desc: "We set up your Self-Managed Super Fund correctly from the start — trust deed, ATO registration, investment strategy and all." },
  { icon: FileText,     title: "Annual Financial Statements",  desc: "Accurate and timely preparation of your SMSF's financial statements, member statements and operating statements." },
  { icon: ClipboardList,title: "SMSF Tax Returns",             desc: "Annual tax returns lodged on time, with careful attention to the tax-effective strategies available inside super." },
  { icon: Shield,       title: "Audit Co-ordination",          desc: "All SMSFs must be audited annually. We co-ordinate with an approved SMSF auditor on your behalf — no hassle for you." },
  { icon: BarChart3,    title: "Compliance Reviews",           desc: "Ongoing compliance monitoring to ensure your fund meets all ATO and superannuation law requirements throughout the year." },
  { icon: TrendingUp,   title: "Investment Strategy Advice",   desc: "Assistance documenting and reviewing your investment strategy to keep it current and compliant with superannuation rules." },
];

const benefits = [
  "CA-qualified accountants with SMSF specialist experience",
  "Fixed annual fee — no surprise bills at lodgement time",
  "Proactive compliance monitoring throughout the year",
  "Full audit co-ordination with ATO-approved auditors",
  "Guidance on pension phase and retirement planning",
  "All work done in-house — nothing sent offshore",
];

const faqs = [
  {
    q: "Is an SMSF right for me?",
    a: "An SMSF can be a great option if you have a balance of $200,000+ and want greater control over your investments. We'll assess your situation and give you an honest answer — including if we think it's not the right fit.",
  },
  {
    q: "How much does it cost to run an SMSF?",
    a: "Costs include accounting, auditing, and any financial advice. We offer a fixed annual fee that covers financial statements, tax return and audit co-ordination. Contact us for a quote based on your fund's specifics.",
  },
  {
    q: "What happens if my SMSF is not compliant?",
    a: "A non-compliant fund can lose its tax-exempt status and be taxed at 45%. We conduct regular compliance checks and catch issues before they become serious ATO problems.",
  },
  {
    q: "Can my SMSF invest in property?",
    a: "Yes — with strict rules. Limited Recourse Borrowing Arrangements (LRBAs), related-party transactions and in-house assets all have specific restrictions. We'll guide you through what's allowed.",
  },
  {
    q: "Do I need an SMSF auditor separate from my accountant?",
    a: "Yes. The ATO requires your SMSF to be audited by an independent, approved SMSF auditor each year. We handle the whole process and co-ordinate with the auditor on your behalf.",
  },
];

export default function SMSFPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy pt-[72px] pb-20 text-white overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold-500/8 blur-3xl translate-x-1/2 -translate-y-1/4" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gold-300 font-medium mb-6">
              <Landmark size={13} />
              Self-Managed Super Funds
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Take control of your{" "}
              <span className="text-gradient-gold">retirement savings</span>
            </h1>
            <p className="text-navy-100 text-lg leading-relaxed mb-8 max-w-2xl">
              An SMSF puts you in the driver&apos;s seat for your retirement. We
              handle the compliance, administration and tax obligations so your
              fund stays on track — and you stay out of trouble with the ATO.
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

      {/* Stats */}
      <section className="bg-gold-500 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {[
              { val: "~600K", label: "SMSFs in Australia" },
              { val: "$900B+", label: "Total SMSF assets" },
              { val: "Annual", label: "Audit requirement" },
              { val: "15%", label: "Concessional tax rate" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-extrabold mb-1">{s.val}</div>
                <div className="text-sm opacity-80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              SMSF Services
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              Everything your fund needs to stay compliant
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              From setup to ongoing administration — we manage the entire SMSF
              lifecycle so you can focus on the investment decisions.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:bg-white transition-all duration-300 h-full">
                  <div className="w-11 h-11 bg-navy-700 rounded-xl flex items-center justify-center mb-4">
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

      {/* Benefits */}
      <section className="section-pad bg-navy-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimateOnScroll direction="left">
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
                Why Duselis &amp; Co. for SMSF
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-5">
                SMSF compliance you can trust
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                The ATO scrutinises SMSFs closely. One compliance breach can cost
                you dearly. Our team stays up to date with the ever-changing super
                laws so your fund remains on the right side of the regulator.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <ul className="space-y-3">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <CheckCircle size={18} className="text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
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
              SMSF questions answered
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
            <Star size={40} className="text-gold-400 mx-auto mb-4 fill-gold-400" />
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Let&apos;s talk about your SMSF
            </h2>
            <p className="text-navy-200 text-lg max-w-xl mx-auto mb-8">
              Whether you&apos;re thinking about setting up a new fund or need a
              fresh set of eyes on your existing SMSF, we&apos;re here to help.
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
