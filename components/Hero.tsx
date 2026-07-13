import Link from "next/link";
import PhoneMockup from "./PhoneMockup";

export default function Hero() {
  return (
    <section className="green-panel !rounded-none pb-0 pt-32 sm:pt-36">
      <div className="container-x relative text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Shaping Financial futures with expertise and care.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          We offer a comprehensive suite of services, from personal banking to
          business solutions, all delivered with unmatched precision and
          excellence.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/open-account" className="btn-lime">
            Get Started
          </Link>
          <Link href="/solution" className="btn-outline-light">
            Watch Demo
          </Link>
        </div>

        {/* phone + floating cards */}
        <div className="relative mt-14 pb-10">
          <PhoneMockup />

          {/* income card */}
          <div className="absolute left-0 top-2 hidden w-44 rounded-2xl bg-white p-4 text-left shadow-float lg:block">
            <p className="text-lg font-semibold text-ink">+374.00</p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[10px] text-mist">Income this month</span>
              <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[10px] font-semibold text-forest-800">
                ↗ +3.4%
              </span>
            </div>
          </div>

          {/* balance card */}
          <div className="absolute right-0 top-16 hidden w-52 rounded-2xl bg-white p-4 text-left shadow-float lg:block">
            <p className="text-xs text-mist">Balance</p>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-2xl font-semibold text-ink">64,573.00</p>
              <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[10px] font-semibold text-forest-800">
                +57%
              </span>
            </div>
          </div>

          {/* BTC card */}
          <div className="absolute bottom-24 left-4 hidden w-48 rounded-2xl bg-white p-4 text-left shadow-float xl:block">
            <div className="flex items-center gap-1">
              {["#F0B90B", "#627EEA", "#16C784", "#8247E5"].map((c) => (
                <span key={c} className="-ml-1 h-7 w-7 rounded-full border-2 border-white first:ml-0" style={{ background: c }} />
              ))}
              <span className="ml-1 rounded-full bg-cream px-2 py-1 text-[10px] font-semibold text-ink">50+</span>
            </div>
            <p className="mt-2 text-[10px] text-mist">BTC/USDT</p>
            <p className="text-xl font-semibold text-ink">$41,984.00</p>
            <p className="text-[10px] font-semibold text-forest-600">+18.25%</p>
            <button className="mt-3 w-full rounded-full bg-forest-800 py-2 text-xs font-medium text-white">
              Sell
            </button>
          </div>

          {/* trade card */}
          <div className="absolute bottom-32 right-4 hidden w-56 rounded-2xl bg-white p-3 text-left shadow-float xl:block">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full bg-forest-700" />
                <span>
                  <span className="block text-[11px] font-semibold text-ink">Devil Ron</span>
                  <span className="block text-[9px] text-mist">02-11-2026</span>
                </span>
              </span>
              <svg viewBox="0 0 60 20" className="h-5 w-14" aria-hidden>
                <path d="M0 12 L8 8 L16 14 L24 6 L32 12 L40 4 L48 10 L60 6" fill="none" stroke="#E5484D" strokeWidth="1.6" />
              </svg>
              <span className="text-[11px] font-semibold text-ink">-18,985.00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
