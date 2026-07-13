import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Productivity from "@/components/Productivity";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = { title: "Integration" };

const integrations = [
  { name: "PayPal", cat: "Payments", body: "Send and receive PayPal payments straight from your Finexa dashboard." },
  { name: "Stripe", cat: "Payments", body: "Sync Stripe payouts and fees automatically into your cash-flow reports." },
  { name: "QuickBooks", cat: "Accounting", body: "Two-way sync of invoices, expenses and journals with QuickBooks Online." },
  { name: "Xero", cat: "Accounting", body: "Keep your Xero ledger up to date without a single manual entry." },
  { name: "Slack", cat: "Notifications", body: "Get spending alerts, low-balance warnings and daily digests in Slack." },
  { name: "Google Sheets", cat: "Reporting", body: "Stream live transactions into Sheets for custom models and analysis." },
  { name: "Shopify", cat: "Commerce", body: "Reconcile store sales, refunds and fees against your bank automatically." },
  { name: "M-Pesa", cat: "Mobile money", body: "Track M-Pesa collections and payouts alongside your bank accounts." },
  { name: "Binance", cat: "Crypto", body: "Monitor exchange balances and trades inside your unified portfolio." },
];

export default function IntegrationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Integration"
        title="Plays perfectly with the tools you already use."
        sub="Connect payments, accounting, commerce and messaging tools in a few clicks — Finexa keeps everything in sync."
      />

      <section className="bg-cream py-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((it) => (
              <article key={it.name} className="card p-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-sm font-bold text-forest-700">
                    {it.name.slice(0, 2)}
                  </span>
                  <span className="rounded-full bg-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-mist">
                    {it.cat}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{it.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{it.body}</p>
                <a href="#" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:underline">
                  Connect
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M3 11L11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Productivity />
      <CtaBanner />
    </>
  );
}
