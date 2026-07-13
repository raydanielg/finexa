const transactions = [
  { name: "Mikel Borle", time: "10:30 AM", amount: "+$350.00", note: "Receive", icon: "MB", up: true },
  { name: "Uber", time: "08:25 AM", amount: "-$10.00", note: "Transfer", icon: "U", up: false },
  { name: "Amazon Shopping", time: "09:45 AM", amount: "-$124.00", note: "Online Shopping", icon: "a", up: false },
];

export default function PhoneMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative mx-auto w-[290px] rounded-[2.6rem] border border-white/15 bg-forest-950 p-2.5 shadow-float ${
        compact ? "sm:w-[270px]" : "sm:w-[310px]"
      }`}
    >
      <div className="rounded-[2.1rem] bg-forest-900 px-4 pb-4 pt-3 text-white">
        {/* status bar */}
        <div className="flex items-center justify-between text-[11px] text-white/80">
          <span>9:41</span>
          <span className="h-5 w-20 rounded-full bg-black/60" />
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-3 rounded-sm bg-white/80" />
            <span className="inline-block h-2 w-2 rounded-sm bg-white/60" />
          </span>
        </div>

        {/* header */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium">Statistic</span>
          <span className="flex gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs">⌕</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs">↻</span>
          </span>
        </div>

        {/* period tabs */}
        <div className="mt-4 flex items-center justify-between rounded-full bg-white/5 p-1 text-[11px]">
          {["Day", "Week", "Month", "Year"].map((t) => (
            <span
              key={t}
              className={`rounded-full px-3.5 py-1.5 ${
                t === "Week" ? "bg-lime-brand font-semibold text-forest-900" : "text-white/60"
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        {/* total */}
        <div className="mt-5 text-center">
          <p className="text-[11px] text-white/60">Total Spendings</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">$6,340.00</p>
        </div>

        {/* chart */}
        <svg viewBox="0 0 240 70" className="mt-3 w-full" aria-hidden>
          <path
            d="M0 55 C 25 30, 45 62, 70 45 S 115 10, 140 35 S 190 60, 240 25"
            fill="none"
            stroke="#8FE649"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M0 40 C 30 60, 60 30, 95 50 S 160 30, 200 48 S 225 35, 240 40"
            fill="none"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="140" cy="35" r="4" fill="#8FE649" stroke="#07271B" strokeWidth="2" />
        </svg>

        {/* transactions sheet */}
        <div className="mt-4 rounded-2xl bg-white p-4 text-ink">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Transaction History</span>
            <span className="text-[10px] text-mist">View all ›</span>
          </div>
          <p className="mt-2 text-[9px] uppercase tracking-wide text-mist">Today</p>
          <ul className="mt-2 space-y-2.5">
            {transactions.map((t) => (
              <li key={t.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-[10px] font-semibold text-forest-700">
                    {t.icon}
                  </span>
                  <span>
                    <span className="block text-[11px] font-medium leading-tight">{t.name}</span>
                    <span className="block text-[9px] text-mist">{t.time}</span>
                  </span>
                </span>
                <span className="text-right">
                  <span
                    className={`block text-[11px] font-semibold leading-tight ${
                      t.up ? "text-forest-600" : "text-ink"
                    }`}
                  >
                    {t.amount}
                  </span>
                  <span className="block text-[9px] text-mist">{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
