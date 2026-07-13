const stats = [
  { value: "3000+", label: "Monthly users", body: "Join over 3000+ satisfied users worldwide." },
  { value: "$9 million", label: "Funding raised", body: "Join our success story with $9 million in funding raised." },
  { value: "99.9%", label: "Uptime percentage", body: "Trust our product with a 99.9% uptime guarantee." },
  { value: "15%", label: "Market share", body: "Choose a market leader with a 15% market share." },
];

export default function Stats() {
  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <div className="text-center">
          <h2 className="section-title">Trusted by thousands across the globe</h2>
          <p className="section-sub">
            Join the global community of thousands who have trusted us, relying
            on our exceptional services and unwavering commitment to their
            success.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* portrait card */}
          <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-forest-800">
            <svg viewBox="0 0 360 400" className="w-full" role="img" aria-label="Smiling customer on a call">
              <rect width="360" height="400" fill="#EDE7DC" />
              <rect x="30" y="60" width="300" height="14" rx="7" fill="#D8CFC0" />
              <rect x="30" y="110" width="300" height="14" rx="7" fill="#D8CFC0" />
              <circle cx="70" cy="45" r="10" fill="#C94F3D" />
              <circle cx="290" cy="95" r="8" fill="#4E7A5A" />
              {/* person */}
              <ellipse cx="185" cy="420" rx="150" ry="150" fill="#2E3A33" />
              <circle cx="185" cy="205" r="58" fill="#B98A63" />
              <path d="M130 195 q55 -75 110 0 q0 -60 -55 -62 q-55 2 -55 62z" fill="#1E1A17" />
              <rect x="150" y="188" width="70" height="16" rx="8" fill="none" stroke="#3B3B3B" strokeWidth="4" />
              <path d="M150 196 h-14 M220 196 h14" stroke="#3B3B3B" strokeWidth="4" />
              <rect x="238" y="188" width="14" height="34" rx="7" fill="#1A1A1A" />
              <path d="M95 400 q90 -140 180 0z" fill="#243329" />
              <rect x="120" y="300" width="130" height="110" rx="16" fill="#F5F1E9" />
              {/* coffee mug */}
              <rect x="86" y="308" width="52" height="44" rx="10" fill="#20261F" />
            </svg>
            <div className="absolute bottom-6 right-[-8px] w-44 rounded-2xl bg-white p-4 shadow-float">
              <p className="text-[10px] text-mist">Total customers</p>
              <p className="mt-1 text-xl font-semibold text-ink">2,420</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[9px] font-semibold text-forest-600">↑ 40% vs last month</span>
                <svg viewBox="0 0 50 18" className="h-4 w-12" aria-hidden>
                  <path d="M0 14 L10 10 L18 13 L28 6 L36 9 L50 2" fill="none" stroke="#1C6B4A" strokeWidth="1.6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-semibold tracking-tight text-ink">{s.value}</p>
                <p className="mt-2 text-base font-semibold text-ink">{s.label}</p>
                <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-mist">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
