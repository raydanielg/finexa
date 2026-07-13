import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = { title: "Solution" };

const solutions = [
  {
    title: "For individuals",
    body: "Track spending, grow savings and invest with AI-driven insights — all from a single, beautifully simple app.",
    points: ["Personal budgets & goals", "Crypto & digital wallet", "Investment insights"],
  },
  {
    title: "For small businesses",
    body: "Cash-flow management, invoicing and reporting built to keep a growing business healthy and audit-ready.",
    points: ["Cash-flow management", "Automated invoicing", "Tax-ready exports"],
  },
  {
    title: "For enterprises",
    body: "Multi-entity accounting, role-based access and dedicated support that scales with thousands of users.",
    points: ["Multi-user roles", "Dedicated account manager", "Custom integrations"],
  },
];

const steps = [
  { n: "01", title: "Open your account", body: "Sign up in under five minutes with just your email and a valid ID — no paperwork, no branch visits." },
  { n: "02", title: "Connect your money", body: "Link banks, cards, PayPal and wallets securely. Finexa pulls everything into one live dashboard." },
  { n: "03", title: "Automate & grow", body: "Set budgets, automate bills and let AI-driven insights guide smarter financial decisions every day." },
];

export default function SolutionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solution"
        title="One platform, every financial journey."
        sub="Whether you're managing a household, a startup or an enterprise, Finexa adapts to the way you work with money."
      />

      <section className="bg-cream py-20">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {solutions.map((s, i) => (
            <article key={s.title} className={i === 1 ? "green-panel p-7" : "card p-7"}>
              <div className="relative">
                <h3 className={`text-xl font-semibold ${i === 1 ? "text-white" : "text-ink"}`}>{s.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-white/75" : "text-mist"}`}>{s.body}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className={`flex items-center gap-3 text-sm ${i === 1 ? "text-white/85" : "text-ink/85"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${i === 1 ? "bg-lime-brand" : "bg-forest-600"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href="/open-account" className={`mt-8 w-full ${i === 1 ? "btn-white" : "btn-dark"}`}>
                  Get Started
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <div className="text-center">
            <h2 className="section-title">How it works</h2>
            <p className="section-sub">From sign-up to smarter money in three simple steps.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <article key={s.n} className="card p-7">
                <span className="text-3xl font-semibold text-forest-600">{s.n}</span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
