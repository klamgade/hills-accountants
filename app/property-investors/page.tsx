import type { Metadata } from "next";
import Link from "next/link";
import {
  Home, CheckCircle, ArrowRight, Phone,
  FileText, TrendingUp, BarChart3, DollarSign,
  Shield, Calculator, ChevronDown, Building2,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Property Investor Accounting",
  description:
    "Specialist tax and accounting for property investors in Castle Hill and the Hills District. Negative gearing, CGT, depreciation and rental returns — maximised.",
};

const services = [
  { icon: FileText,    title: "Rental Property Tax Returns", desc: "Accurate tax returns covering all rental income and deductions — interest, rates, repairs, management fees and more." },
  { icon: Calculator,  title: "Depreciation Schedules",      desc: "We work with quantity surveyors to prepare detailed depreciation reports, maximising your non-cash deductions every year." },
  { icon: TrendingUp,  title: "Capital Gains Tax (CGT) Planning", desc: "Strategic timing of asset sales to minimise CGT, including 50% CGT discount strategies and main residence exemptions." },
  { icon: DollarSign,  title: "Negative Gearing Strategy",   desc: "Structuring your property investments to optimise negative gearing — maximising deductions while maintaining compliance." },
  { icon: BarChart3,   title: "Portfolio Review & Strategy", desc: "Holistic review of your property portfolio's tax position — now and into the future — to support smarter investment decisions." },
  { icon: Shield,      title: "Land Tax Advice",             desc: "NSW land tax can catch investors by surprise. We help you understand your obligations and structure holdings effectively." },
];

const deductions = [
  "Mortgage interest",
  "Rental management fees",
  "Council rates & water",
  "Insurance premiums",
  "Repairs & maintenance",
  "Depreciation (plant & structure)",
  "Accounting & legal fees",
  "Advertising for tenants",
  "Strata levies",
  "Travel to inspect property",
];

const faqs = [
  {
    q: "What is negative gearing and how does it help me?",
    a: "Negative gearing occurs when your rental expenses (including interest) exceed your rental income. The resulting loss can be offset against your other income — reducing your total tax payable. We'll make sure you're structured correctly to take full advantage of it.",
  },
  {
    q: "Do I need a depreciation schedule for my investment property?",
    a: "If your property was built after 1985, a depreciation schedule prepared by a quantity surveyor can unlock thousands of dollars in non-cash deductions annually. It typically pays for itself in the first year.",
  },
  {
    q: "How is Capital Gains Tax (CGT) calculated on investment properties?",
    a: "CGT is calculated on the profit from selling a property. If you've owned it for more than 12 months, you're entitled to a 50% CGT discount. We help you plan the timing of sales to minimise the tax impact.",
  },
  {
    q: "I own multiple investment properties — can you manage them all?",
    a: "Absolutely. We work with investors with single properties right up to large portfolios. We'll review your entire portfolio holistically and make sure the structure and tax position is optimised.",
  },
  {
    q: "What's the difference between repairs and capital improvements for tax?",
    a: "Repairs are immediately deductible; capital improvements are depreciated over time. The distinction isn't always obvious, and the ATO watches this closely. We'll classify your expenses correctly every time.",
  },
];

export default function PropertyInvestorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy pt-[72px] pb-20 text-white overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gold-600/10 blur-3xl translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gold-300 font-medium mb-6">
              <Home size={13} />
              Property Investor Accounting
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Maximise your property returns,{" "}
              <span className="text-gradient-gold">minimise your tax</span>
            </h1>
            <p className="text-navy-100 text-lg leading-relaxed mb-8 max-w-2xl">
              From negative gearing and depreciation schedules to CGT planning
              and land tax advice — we make sure property investors in the Hills
              District claim every dollar they&apos;re entitled to.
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
              Property Investor Services
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              Every property investor&apos;s tax needs, covered
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Whether you own one investment property or a growing portfolio,
              we have the expertise to optimise your tax position.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:bg-white transition-all duration-300 h-full">
                  <div className="w-11 h-11 bg-gold-600 rounded-xl flex items-center justify-center mb-4">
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
      <section className="section-pad bg-navy-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimateOnScroll direction="left">
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
                Deductions We Claim For You
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-5">
                Are you claiming what you should be?
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Many property investors miss out on legitimate deductions —
                often because their accountant isn&apos;t a specialist. We know
                property inside out and leave nothing on the table.
              </p>
              <Link href="/contact" className="btn-outline-navy">
                Review My Property Tax <ArrowRight size={16} />
              </Link>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="grid grid-cols-2 gap-3">
                {deductions.map((d, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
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
              Property investment tax questions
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
            <Building2 size={40} className="text-gold-400 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Get your property tax working harder
            </h2>
            <p className="text-navy-200 text-lg max-w-xl mx-auto mb-8">
              Book a free chat and let us review your property investment tax
              position. There&apos;s often more to claim than you think.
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
