"use client";

import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Basic Plan",
    tag: "Ideal for getting started",
    monthly: 49,
    featured: false,
    includes: [
      "Track income & expenses",
      "Cash Flow Management",
      "Set savings goals",
      "Monthly spending reports",
      "Basic dashboard access",
    ],
  },
  {
    name: "Pro Plan",
    tag: "Perfect for growing teams",
    monthly: 169,
    featured: true,
    includes: [
      "All Basic features",
      "Unlimited transactions",
      "Advanced Financial Reports",
      "Recurring income & expense tracking",
      "Export financial reports",
    ],
  },
  {
    name: "Business Plus",
    tag: "Built to scale",
    monthly: 299,
    featured: false,
    includes: [
      "Everything in Pro Plan",
      "Multi-user access with roles",
      "Advanced Financial Reports",
      "Dedicated account manager",
      "Custom dashboard integrations",
    ],
  },
];

function Check({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
        light ? "border-white/40 text-lime-brand" : "border-forest-600/40 text-forest-600"
      }`}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
        <path d="M2 5.5l2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="bg-cream py-20" id="pricing">
      <div className="container-x">
        <div className="text-center">
          <h2 className="section-title">Explore our pricing plans</h2>
          <p className="section-sub">
            We help to keep track of your expenses and incomes. It shows the
            flow of records over a specific period of time — weekly, monthly or
            yearly.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-card">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-sm transition-colors ${
                !yearly ? "bg-forest-800 font-medium text-white" : "text-mist"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm transition-colors ${
                yearly ? "bg-forest-800 font-medium text-white" : "text-mist"
              }`}
            >
              Yearly
              <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[10px] font-semibold text-forest-800">
                30% SAVE
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => {
            const price = yearly ? Math.round(p.monthly * 12 * 0.7) : p.monthly;
            return (
              <article
                key={p.name}
                className={p.featured ? "green-panel p-7" : "card p-7"}
              >
                <div className="relative">
                  <h3 className={`text-xl font-semibold ${p.featured ? "text-white" : "text-ink"}`}>
                    {p.name}
                  </h3>
                  <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-mist"}`}>
                    {p.tag}
                  </p>
                  <hr className={`my-5 ${p.featured ? "border-white/15" : "border-line"}`} />
                  <p className={`text-4xl font-semibold ${p.featured ? "text-white" : "text-ink"}`}>
                    ${price}
                  </p>
                  <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-mist"}`}>
                    {yearly ? "Yearly Subscription" : "Monthly Subscription"}
                  </p>

                  <Link
                    href="/open-account"
                    className={`mt-6 w-full ${p.featured ? "btn-white" : "btn-dark"}`}
                  >
                    Get Started
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M3 11L11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>

                  <p className={`mt-6 text-sm font-medium ${p.featured ? "text-white" : "text-ink"}`}>
                    Includes
                  </p>
                  <ul className="mt-4 space-y-3">
                    {p.includes.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <Check light={p.featured} />
                        <span className={`text-sm ${p.featured ? "text-white/85" : "text-ink/85"}`}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-6 text-xs ${p.featured ? "text-white/50" : "text-mist"}`}>
                    You can easily cancel anytime
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
