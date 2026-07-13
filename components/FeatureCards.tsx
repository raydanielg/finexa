const features = [
  {
    title: "Smart Portfolio Management",
    body: "Easily track, optimize, and grow your investments with intelligent portfolio insights.",
    icon: "M5 4h10v12H5z M8 8h4 M8 11h4",
    dark: false,
  },
  {
    title: "Seamless Access Across Devices",
    body: "Manage your wealth and financial operations securely from any device, anytime.",
    icon: "M6 3h8v14H6z M9 14h2",
    dark: true,
  },
  {
    title: "Fast & Secure Transactions",
    body: "Experience lightning-fast payments and transfers with top-grade financial security.",
    icon: "M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5l7-3z M7.5 10l2 2 3-3.5",
    dark: false,
  },
  {
    title: "Built To Reduce Financial Stress",
    body: "Simplify money management with tools designed to reduce complexity and give you peace of mind.",
    icon: "M4 12c2-5 10-5 12 0 M10 4v4 M7 16h6",
    dark: false,
  },
];

export default function FeatureCards() {
  return (
    <section className="bg-cream py-20" id="features">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <h2 className="section-title max-w-md">
            Powerful Banking Features To Realize Product Vision
          </h2>
          <p className="text-sm leading-relaxed text-mist">
            Empower your financial growth with Finexa, the leading finance
            software platform designed to streamline investments and wealth
            management.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article
              key={f.title}
              className={
                f.dark
                  ? "green-panel p-6"
                  : "card p-6 transition-transform duration-200 hover:-translate-y-1"
              }
            >
              <span
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl ${
                  f.dark ? "bg-white/10 text-lime-brand" : "bg-cream text-forest-700"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className={`relative mt-10 text-lg font-semibold leading-snug ${f.dark ? "text-white" : "text-ink"}`}>
                {f.title}
              </h3>
              <p className={`relative mt-3 text-sm leading-relaxed ${f.dark ? "text-white/70" : "text-mist"}`}>
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
