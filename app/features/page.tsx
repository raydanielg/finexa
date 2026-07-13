import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FeatureCards from "@/components/FeatureCards";
import Productivity from "@/components/Productivity";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = { title: "Features" };

const extras = [
  { title: "Real-time analytics", body: "Live dashboards for balances, spendings and income, updated to the second across every connected account." },
  { title: "Automated invoicing", body: "Create, send and reconcile invoices automatically, with reminders that chase late payers for you." },
  { title: "Budget planning", body: "Set category budgets, get alerts before you overspend, and roll unused amounts into savings goals." },
  { title: "Tax-ready reports", body: "One-click exports formatted for your accountant, covering income, expenses and deductible items." },
  { title: "Fraud monitoring", body: "Machine-learning models watch every transaction and flag anything unusual within seconds." },
  { title: "Team permissions", body: "Give accountants, managers and staff exactly the access they need — nothing more, nothing less." },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Every tool your money needs, in one place."
        sub="From daily spending to long-term wealth, Finexa gives you a complete, secure toolkit for personal and business finance."
      />

      <FeatureCards />

      <section className="bg-white py-20">
        <div className="container-x">
          <div className="text-center">
            <h2 className="section-title">And a lot more under the hood</h2>
            <p className="section-sub">
              Beyond the essentials, Finexa ships with the power features
              growing teams ask for most.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map((f, i) => (
              <article key={f.title} className="card p-6 transition-transform duration-200 hover:-translate-y-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-sm font-semibold text-forest-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{f.body}</p>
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
