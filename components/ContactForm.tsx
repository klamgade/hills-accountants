"use client";
import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";

const serviceOptions = [
  "Small Business Accounting",
  "Tradie Accounting",
  "SMSF Administration",
  "Property Investor Accounting",
  "General Enquiry",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} className="text-gold-500" />
        </div>
        <h3 className="text-2xl font-bold text-navy-500 mb-2">
          Thanks, we&apos;ll be in touch!
        </h3>
        <p className="text-gray-500 mb-6">
          One of our Chartered Accountants will get back to you within one
          business day.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", phone: "", service: "", message: "" });
          }}
          className="text-gold-600 text-sm font-semibold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-xl font-bold text-navy-500 mb-6">Send us a message</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Smith"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="0400 000 000"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jane@business.com.au"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            I Need Help With
          </label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition bg-white"
          >
            <option value="">Select a service…</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Message *
          </label>
          <textarea
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us a bit about your situation and what you're looking for…"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-navy-500 hover:bg-navy-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12" cy="12" r="10"
                  stroke="currentColor" strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              Sending…
            </span>
          ) : (
            <>
              Send Message <Send size={16} />
            </>
          )}
        </button>

        <p className="text-xs text-gray-400 text-center">
          We&apos;ll respond within one business day. Prefer to call?{" "}
          <a
            href="tel:0296804766"
            className="text-gold-600 font-semibold hover:underline"
          >
            02 9680 4766
          </a>
        </p>
      </form>
    </>
  );
}
