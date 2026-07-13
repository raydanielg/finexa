const items = [
  {
    title: "Bill Payments",
    body: "Schedule and automate recurring payments to avoid late fees.",
    icon: "M6 3h8l2 2v12H6z M9 8h4 M9 11h4",
  },
  {
    title: "Crypto & Digital Wallet",
    body: "Securely store, send, and receive cryptocurrencies and digital assets.",
    icon: "M10 2a8 8 0 100 16 8 8 0 000-16z M8 7h3.5a1.5 1.5 0 010 3H8m0 0h4a1.5 1.5 0 010 3H8 M10 5v2 M10 13v2",
  },
  {
    title: "Investment Insights",
    body: "Get AI-driven recommendations for smarter financial growth and portfolio management.",
    icon: "M3 15l4-5 3 3 5-7 2 3 M3 17h14",
  },
];

export default function Productivity() {
  return (
    <section className="bg-cream pb-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Enhanced productivity</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mist sm:text-base">
            Each of our features is crafted with the necessary depth to deliver
            a fully customized and seamless user flow, tailored precisely to
            your unique vision and needs.
          </p>
          <ul className="mt-9 space-y-7">
            {items.map((it) => (
              <li key={it.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-forest-700 shadow-card">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={it.icon} />
                  </svg>
                </span>
                <span>
                  <h3 className="text-base font-semibold text-ink">{it.title}</h3>
                  <p className="mt-1 max-w-sm text-sm leading-relaxed text-mist">{it.body}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* transfer visual */}
        <div className="relative rounded-3xl bg-white p-8 shadow-card sm:p-12">
          {/* dotted world */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
            {Array.from({ length: 220 }).map((_, i) => {
              const x = (i * 37) % 400;
              const y = 20 + ((i * 53) % 260);
              return <circle key={i} cx={x} cy={y} r="1.6" fill="#D8DED9" />;
            })}
            <path d="M300 120 C 330 150, 320 200, 350 230" fill="none" stroke="#9AA79F" strokeDasharray="3 5" />
          </svg>

          <div className="relative mx-auto max-w-xs rounded-3xl bg-green-sheen p-6 text-white shadow-float">
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-700">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M3 8l7-5 7 5M4 8v8h12V8M8 16v-5h4v5" />
                </svg>
              </span>
              <span className="rounded-full border border-white/30 px-3 py-1 text-xs">Free</span>
            </div>
            <p className="mt-4 text-sm font-medium">Bank Transfer</p>
            <div className="mt-3 flex items-center justify-between rounded-full bg-white p-2">
              <span className="h-7 w-10 rounded-full bg-gradient-to-r from-[#007A4D] via-[#FFB612] to-[#DE3831]" />
              <span className="flex items-center gap-1 text-forest-700">
                <span className="h-1 w-1 rounded-full bg-line" />
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>↗</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span className="h-1 w-1 rounded-full bg-line" />
              </span>
              <span className="h-7 w-10 rounded-full bg-gradient-to-r from-[#00732F] to-[#0B6623]" />
            </div>
            <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-white/70">
              <span className="font-semibold text-white">PayPal</span>
              <span>to</span>
              <span className="font-semibold text-white">PayPal</span>
            </div>
            <p className="mt-5 text-xs text-white/70">Amount</p>
            <p className="text-2xl font-semibold">$3,300.00</p>
            <p className="mt-1 text-[11px] text-white/70">In review up to 3 days</p>
          </div>
        </div>
      </div>
    </section>
  );
}
