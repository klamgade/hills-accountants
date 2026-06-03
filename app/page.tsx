import Link from "next/link";
import {
  Briefcase,
  HardHat,
  Landmark,
  Home,
  CheckCircle,
  Phone,
  ArrowRight,
  MapPin,
  Shield,
  Users,
  Star,
  TrendingUp,
  FileText,
  Clock,
  BarChart3,
  ChevronDown,
} from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

/* ─── Hero dashboard mockup ─── */
const chartBars: { hClass: string; colorClass: string }[] = [
  { hClass: "h-[50px]",  colorClass: "bg-navy-500/15" },
  { hClass: "h-[67px]",  colorClass: "bg-navy-500/25" },
  { hClass: "h-[84px]",  colorClass: "bg-navy-500/35" },
  { hClass: "h-[62px]",  colorClass: "bg-navy-500/45" },
  { hClass: "h-[95px]",  colorClass: "bg-navy-500/55" },
  { hClass: "h-[78px]",  colorClass: "bg-navy-500/65" },
  { hClass: "h-[101px]", colorClass: "bg-gold-500" },
];
const chartMonths = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto select-none mt-12 lg:mt-0">
      <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-0.5">
              Financial Overview
            </div>
            <div className="text-xl font-bold text-navy-500">FY 2024–25</div>
          </div>
          <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center">
            <BarChart3 size={20} className="text-navy-500" />
          </div>
        </div>

        <div className="flex items-end gap-1.5 h-28 mb-2">
          {chartBars.map((bar, i) => (
            <div key={i} className="flex-1">
              <div className={`w-full rounded-t-md ${bar.hClass} ${bar.colorClass}`} />
            </div>
          ))}
        </div>
        <div className="flex gap-1.5 mb-5">
          {chartMonths.map((m, i) => (
            <div
              key={i}
              className="flex-1 text-center text-[9px] text-gray-400 font-medium"
            >
              {m}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-navy-50 rounded-xl p-3">
            <div className="text-xs text-gray-500 mb-1">Tax Saved</div>
            <div className="text-lg font-bold text-navy-500">$12,450</div>
            <div className="text-xs text-emerald-600 flex items-center gap-1">
              <TrendingUp size={10} />
              +18% this FY
            </div>
          </div>
          <div className="bg-gold-50 rounded-xl p-3">
            <div className="text-xs text-gray-500 mb-1">BAS Status</div>
            <div className="text-lg font-bold text-gold-600">Lodged ✓</div>
            <div className="text-xs text-gray-400">Q2 2025</div>
          </div>
        </div>
      </div>

      <div className="absolute -top-5 -right-5 bg-gold-500 rounded-xl shadow-xl p-3.5 text-white animate-float z-10">
        <div className="flex items-center gap-2">
          <Shield size={16} />
          <div>
            <div className="text-xs font-bold leading-tight">CA Qualified</div>
            <div className="text-[10px] opacity-75">Chartered Accountant</div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-5 bg-navy-600 rounded-xl shadow-xl p-3.5 text-white animate-float animation-delay-1200 z-10">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-gold-400" />
          <div>
            <div className="text-xs font-bold leading-tight">Castle Hill</div>
            <div className="text-[10px] opacity-70">Hills District, NSW</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Data ─── */
const services = [
  {
    href: "/small-business",
    icon: Briefcase,
    label: "Small Business Owners",
    color: "bg-navy-500",
    lightColor: "bg-navy-50",
    textColor: "text-navy-500",
    desc: "Tax returns, BAS, payroll, business advisory — we handle the numbers so you can focus on running your business.",
    tags: ["Tax Returns", "BAS & GST", "Payroll", "Business Advisory"],
  },
  {
    href: "/tradies",
    icon: HardHat,
    label: "Tradies",
    color: "bg-gold-500",
    lightColor: "bg-gold-50",
    textColor: "text-gold-600",
    desc: "Plumber, sparky, builder or landscaper — we speak your language and make sure you're claiming every dollar.",
    tags: ["Vehicle Deductions", "Tools & Equipment", "Sub-contractors", "Cash Flow"],
  },
  {
    href: "/smsf",
    icon: Landmark,
    label: "SMSF",
    color: "bg-navy-700",
    lightColor: "bg-navy-50",
    textColor: "text-navy-700",
    desc: "Take control of your retirement savings. We manage the compliance, admin and tax so your fund stays on track.",
    tags: ["SMSF Setup", "Annual Accounts", "Audit Co-ordination", "Compliance"],
  },
  {
    href: "/property-investors",
    icon: Home,
    label: "Property Investors",
    color: "bg-gold-600",
    lightColor: "bg-gold-50",
    textColor: "text-gold-700",
    desc: "From negative gearing to depreciation schedules — we maximise your property returns and minimise your tax.",
    tags: ["Negative Gearing", "CGT Planning", "Depreciation", "Rental Returns"],
  },
];

const whyUs = [
  {
    icon: Shield,
    title: "Chartered Accountants (CA)",
    desc: "We hold the highest professional designation in accounting — Chartered Accountants Australia & New Zealand.",
  },
  {
    icon: MapPin,
    title: "Castle Hill Locals",
    desc: "We live and work in the Hills District. We know the local market, the local businesses, and the local community.",
  },
  {
    icon: Star,
    title: "All Work Done In-House",
    desc: "Your financials never get sent offshore. Every piece of work is completed right here in Castle Hill by our team.",
  },
  {
    icon: Users,
    title: "Personal Service",
    desc: "You'll always deal with a qualified accountant — not a call centre, not a junior, not an overseas outsourcer.",
  },
  {
    icon: FileText,
    title: "Plain English Advice",
    desc: "No jargon, no fluff. We explain your options clearly so you can make informed decisions with confidence.",
  },
  {
    icon: Clock,
    title: "Proactive, Not Reactive",
    desc: "We don't just lodge your returns — we plan ahead, flag opportunities and keep you ahead of ATO deadlines.",
  },
];

const steps = [
  {
    num: "01",
    title: "Book a Free Chat",
    desc: "A relaxed 30-minute call or in-office meeting to get to know each other. No cost, no obligation, no sales pitch.",
  },
  {
    num: "02",
    title: "We Assess Your Situation",
    desc: "We review your current position, spot gaps, and identify tax-saving opportunities specific to your circumstances.",
  },
  {
    num: "03",
    title: "Ongoing Partnership",
    desc: "Proactive advice, timely reminders, and a real relationship — not just a once-a-year tax return.",
  },
];

const testimonials = [
  {
    name: "Michael T.",
    role: "Plumber · Baulkham Hills",
    quote:
      "Duselis & Co. have been looking after our plumbing business for years. They know tradie finances inside out — I've never missed a deduction since switching.",
    stars: 5,
  },
  {
    name: "Sarah K.",
    role: "Café Owner · Castle Hill",
    quote:
      "Finally found accountants who explain everything in plain English. BAS used to stress me out every quarter — now it's done without a second thought.",
    stars: 5,
  },
  {
    name: "David R.",
    role: "SMSF Trustee · Kellyville",
    quote:
      "My SMSF is fully compliant and I know exactly where I stand at all times. Couldn't recommend them more highly for anyone managing their own super.",
    stars: 5,
  },
];

const faqs = [
  {
    q: "Do you only work with Hills District clients?",
    a: "We're based in Castle Hill and most of our clients are local — but we work with businesses and individuals across Sydney and throughout NSW. If you're looking for accountants who understand the local Hills District market, you're in the right place.",
  },
  {
    q: "What's included in a free chat?",
    a: "A no-obligation 30-minute conversation (in-office or over the phone) where we get to understand your situation — your business structure, current pain points, and what you're hoping to achieve. No cost, no pressure.",
  },
  {
    q: "Do you handle bookkeeping as well as accounting?",
    a: "Yes. We work with Xero and MYOB and can take care of your day-to-day bookkeeping, BAS lodgements, and payroll as well as end-of-year tax returns and business advisory.",
  },
  {
    q: "I'm behind on my tax returns — can you help?",
    a: "Absolutely. It's more common than you'd think, and the ATO has processes for getting back on track. We'll deal with the ATO on your behalf and get you sorted without the drama.",
  },
  {
    q: "How do you work with tradies who have irregular income?",
    a: "We know that tradie income can be lumpy. We help with cash flow planning, PAYG instalments and tax estimates so you're never caught short at tax time.",
  },
];

/* ─── Page ─── */
export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="gradient-navy min-h-screen flex items-center pt-[72px] overflow-hidden relative">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-navy-400/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-gold-500/10 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gold-300 font-medium mb-6">
                <MapPin size={13} />
                Castle Hill · Hills District · Sydney
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-tight mb-5">
                Your Hills District{" "}
                <span className="text-gradient-gold">Chartered Accountants</span>
              </h1>

              <p className="text-navy-100 text-lg leading-relaxed mb-8 max-w-xl">
                We help Castle Hill&apos;s small business owners, tradies, SMSF
                trustees and property investors keep more of what they earn —
                with plain English advice and zero jargon.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/contact" className="btn-primary text-base px-7 py-3.5 animate-pulse-gold">
                  Book a Free Chat <ArrowRight size={18} />
                </Link>
                <Link href="#services" className="btn-outline text-base px-7 py-3.5">
                  Explore Services
                </Link>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {[
                  "CA Qualified",
                  "Castle Hill Locals",
                  "In-House Only",
                  "Plain English",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-1.5 text-sm text-navy-200">
                    <CheckCircle size={14} className="text-gold-400 shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: mockup */}
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="bg-gold-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center lg:justify-between items-center gap-4 text-white text-sm font-semibold">
            {[
              "Chartered Accountants Australia & New Zealand",
              "Certificate of Public Practice",
              "All Work Done In-House",
              "Call Us: 02 9680 4766",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle size={14} className="opacity-80" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Help ── */}
      <section id="services" className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-14">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              Who We Help
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              Specialist accounting for every stage
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              We don&apos;t try to be everything to everyone. We focus on four
              client types and do them exceptionally well.
            </p>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.href} delay={i * 100}>
                <Link
                  href={s.href}
                  className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden h-full"
                >
                  <div className={`${s.color} px-6 py-5`}>
                    <s.icon size={28} className="text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className={`font-bold text-lg mb-2 ${s.textColor}`}>
                      {s.label}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {s.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`${s.lightColor} ${s.textColor} text-[10px] font-semibold px-2 py-0.5 rounded-full`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className={`flex items-center gap-1 text-sm font-semibold ${s.textColor} group-hover:gap-2 transition-all`}>
                      Learn more <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-pad bg-navy-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimateOnScroll direction="left">
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
                Why Duselis &amp; Co.
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-5">
                Local accountants who actually care
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                We&apos;re not a big impersonal firm. We&apos;re your Hills
                District neighbours — qualified, experienced, and genuinely
                invested in helping your business grow.
              </p>
              <Link href="/contact" className="btn-outline-navy">
                Book a Free Chat <ArrowRight size={16} />
              </Link>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 gap-5">
              {whyUs.map((item, i) => (
                <AnimateOnScroll key={item.title} delay={i * 80} direction="right">
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center mb-3">
                      <item.icon size={18} className="text-navy-500" />
                    </div>
                    <h3 className="font-bold text-navy-500 mb-1.5 text-sm">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-14">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500 mb-4">
              Getting started is simple
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              Three easy steps to better finances and more peace of mind.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-gradient-to-r from-gold-200 via-gold-400 to-gold-200" />

            {steps.map((step, i) => (
              <AnimateOnScroll key={step.num} delay={i * 150}>
                <div className="relative text-center">
                  <div className="w-24 h-24 gradient-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gold-500/20">
                    <span className="text-3xl font-extrabold text-white">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy-500 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {step.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-12">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              Book Your Free Chat <ArrowRight size={18} />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-pad gradient-navy text-white">
        <div className="container-max">
          <AnimateOnScroll className="text-center mb-14">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-3">
              Client Reviews
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              What our clients say
            </h2>
            <p className="text-navy-200 max-w-xl mx-auto text-lg">
              Real Hills District businesses, real results.
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={t.name} delay={i * 100}>
                <div className="bg-white/10 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/15 transition-colors">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={14} className="text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <p className="text-navy-100 text-sm leading-relaxed mb-5 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div className="font-bold text-white text-sm">{t.name}</div>
                    <div className="text-navy-300 text-xs">{t.role}</div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-pad bg-gray-50">
        <div className="container-max max-w-3xl">
          <AnimateOnScroll className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-3">
              FAQs
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-500">
              Common questions
            </h2>
          </AnimateOnScroll>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AnimateOnScroll key={i} delay={i * 60}>
                <details className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-semibold text-navy-500 hover:text-gold-600 transition-colors">
                    {faq.q}
                    <ChevronDown
                      size={18}
                      className="text-gold-500 shrink-0 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                    {faq.a}
                  </div>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="section-pad bg-white">
        <div className="container-max">
          <AnimateOnScroll>
            <div className="gradient-navy rounded-3xl p-10 sm:p-14 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold-500/10 blur-2xl" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
              </div>
              <div className="relative z-10">
                <div className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-3">
                  Get Started
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                  Ready to keep more of what you earn?
                </h2>
                <p className="text-navy-200 text-lg max-w-xl mx-auto mb-8">
                  Book a free, no-pressure chat with a Chartered Accountant.
                  No jargon, no lock-in — just straight-talking advice.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact" className="btn-primary text-base px-8 py-4">
                    Book Free Chat <ArrowRight size={18} />
                  </Link>
                  <a
                    href="tel:0296804766"
                    className="btn-outline text-base px-8 py-4"
                  >
                    <Phone size={18} /> 02 9680 4766
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
