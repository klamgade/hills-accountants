import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase, CheckCircle, ArrowRight, Phone,
  FileText, BarChart3, Users, Calculator,
  TrendingUp, ClipboardList, Shield,
  ChevronDown,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Small Business Accounting",
  description:
    "Chartered Accountants for small business owners in Castle Hill and the Hills District. Tax, BAS, payroll, bookkeeping and business advisory — all done in-house.",
};

const services = [
  { icon: FileText,      title: "Tax Returns & Planning",   desc: "Individual and company tax returns lodged correctly and on time, with proactive planning to minimise your liability." },
  { icon: ClipboardList, title: "BAS & GST",                desc: "Quarterly and monthly BAS lodgements handled for you. No missed deadlines, no ATO stress." },
  { icon: Users,         title: "Payroll & PAYG",           desc: "Single Touch Payroll (STP), PAYG withholding, superannuation — we keep you compliant with Fair Work and ATO obligations." },
  { icon: Calculator,    title: "Bookkeeping",              desc: "Xero and MYOB bookkeeping so your accounts are always accurate and up to date when you need them." },
  { icon: TrendingUp,    title: "Business Advisory",        desc: "Cash flow forecasting, profitability analysis and strategic guidance to help you grow with confidence." },
  { icon: BarChart3,     title: "Company & Trust Setups",   desc: "Setting up the right structure from day one — company, trust or sole trader — to protect your assets and minimise tax." },
];

const benefits = [
  "CA-qualified accountants — not bookkeepers or juniors",
  "All work completed in-house in Castle Hill (no overseas outsourcing)",
  "Xero Certified partners — seamless cloud accounting",
  "Proactive reminders so you never miss an ATO deadline",
  "Fixed-fee arrangements available — no bill shock",
  "Real relationships, not a revolving door of staff",
];

const faqs = [
  {
    q: "What's the difference between an accountant and a bookkeeper?",
    a: "A bookkeeper records day-to-day transactions. A Chartered Accountant does that plus tax planning, financial analysis, compliance and strategic advice. We do both.",
  },
  {
    q: "Can you help me choose the right business structure?",
    a: "Absolutely. Whether you're starting out or restructuring, we'll help you choose between sole trader, company, partnership or trust — based on your specific situation, not a cookie-cutter template.",
  },
  {
    q: "Do you offer fixed-fee pricing?",
    a: "Yes. We prefer to agree on a fixed fee upfront so you know exactly what you're paying. No surprise bills at the end of the year.",
  },
  {
    q: "How often should I be in contact with my accountant?",
    a: "More often than just tax time. We recommend quarterly check-ins at a minimum so we can track performance, plan ahead and make sure you're not leaving money on the table.",
  },
  {
    q: "Do you work with Xero?",
    a: "Yes — we're Xero Certified Advisors and prefer it for most small businesses. We also work with MYOB and can advise on the right software for your business.",
  },
];

export default function SmallBusinessPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy pt-[72px] pb-20 text-white overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gold-300 font-medium mb-6">
              <Briefcase size={13} />
              Small Business Accounting
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Accounting that works as{" "}
              <span className="text-gradient-gold">hard as you do</span>
            </h1>
            <p className="text-navy-100 text-lg leading-relaxed mb-8 max-w-2xl">
              Whether you&apos;re a sole trader or running a small team, we handle
              your tax, BAS, payroll and books — so you can focus on running your
              business, not drowning in paperwork.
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

      {/* Services grid */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              What We Handle For You
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              End-to-end small business accounting
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              From setting up your structure on day one to planning your exit
              strategy — we&apos;re with you every step of the way.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:bg-white transition-all duration-300 h-full">
                  <div className="w-11 h-11 bg-navy-500 rounded-xl flex items-center justify-center mb-4">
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
                Why Choose Us
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-5">
                Not just another accounting firm
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                We&apos;re Chartered Accountants based right here in Castle Hill. We
                understand the Hills District business community and what it takes
                to run a successful small business in Sydney.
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
              Small business accounting questions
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
            <Shield size={40} className="text-gold-400 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Ready to get your finances sorted?
            </h2>
            <p className="text-navy-200 text-lg max-w-xl mx-auto mb-8">
              Book a free, no-obligation chat. We&apos;ll assess your situation and
              tell you exactly how we can help — no lock-in, no pressure.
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
