"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How much does it cost to get started with Finexa?",
    a: "You can start on the Basic Plan at $49 per month, and upgrade to Pro or Business Plus at any time as your team grows. Every plan can be cancelled anytime.",
  },
  {
    q: "Is my financial data secure on the platform?",
    a: "Yes. Finexa uses bank-grade encryption in transit and at rest, with two-factor authentication and role-based access controls so only the right people see your data.",
  },
  {
    q: "Can I connect my existing bank accounts and wallets?",
    a: "Empower your financial management with Finexa — the leading finance software platform designed to streamline your financial operations, connecting banks, cards, PayPal and crypto wallets in minutes.",
  },
  {
    q: "Does Finexa support multiple currencies?",
    a: "Yes. You can track balances, invoices and reports in over 40 currencies, with automatic exchange-rate updates every hour.",
  },
  {
    q: "Can my whole team use one account?",
    a: "On Business Plus you get multi-user access with roles, so accountants, managers and owners each see exactly what they need.",
  },
  {
    q: "What kind of reports can I export?",
    a: "Cash-flow statements, spending breakdowns, income reports and tax-ready summaries can all be exported as PDF or CSV on Pro and above.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. There are no lock-in contracts — cancel from your dashboard in two clicks and keep access until the end of your billing period.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(2);

  return (
    <section className="bg-cream py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="section-title">Building Trust Through Excellence</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist sm:text-base">
            Real feedback from clients who&apos;ve experienced measurable
            success in their financial journey.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const open = i === openIdx;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-xl transition-colors ${
                  open ? "bg-forest-800 text-white" : "card"
                }`}
              >
                <button
                  className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  aria-expanded={open}
                >
                  <span className={`text-sm ${open ? "text-white/60" : "text-mist"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 text-sm font-medium ${open ? "text-white" : "text-ink"}`}>
                    {f.q}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`transition-transform ${open ? "rotate-180 text-lime-brand" : "text-mist"}`}
                    aria-hidden
                  >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {open && (
                  <p className="px-5 pb-5 pl-[3.4rem] text-sm leading-relaxed text-white/75">
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
