import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Open an account" };

const perks = [
  "Free to open — no hidden fees",
  "Bank-grade security & 2FA",
  "Connect banks, cards & wallets",
  "Cancel anytime, no lock-in",
];

export default function OpenAccountPage() {
  return (
    <section className="green-panel !rounded-none min-h-screen pb-24 pt-36">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div className="text-white">
          <h1 className="max-w-md text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Open your Finexa account in minutes.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Join over 3000+ people and businesses shaping their financial
            future with expertise and care.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime-brand text-forest-900">
                  <svg width="11" height="11" viewBox="0 0 10 10" fill="none" aria-hidden>
                    <path d="M2 5.5l2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full max-w-md justify-self-center rounded-3xl bg-white p-8 shadow-float sm:p-10 lg:justify-self-end">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Create your account</h2>
          <form className="mt-6 space-y-4" action="#">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="first" className="text-xs font-medium text-ink">First name</label>
                <input id="first" required placeholder="Asha" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white" />
              </div>
              <div>
                <label htmlFor="last" className="text-xs font-medium text-ink">Last name</label>
                <input id="last" required placeholder="Juma" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white" />
              </div>
            </div>
            <div>
              <label htmlFor="email2" className="text-xs font-medium text-ink">Email address</label>
              <input id="email2" type="email" required placeholder="you@example.com" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white" />
            </div>
            <div>
              <label htmlFor="pass2" className="text-xs font-medium text-ink">Password</label>
              <input id="pass2" type="password" required placeholder="At least 8 characters" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white" />
            </div>
            <div>
              <label htmlFor="type" className="text-xs font-medium text-ink">Account type</label>
              <select id="type" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white">
                <option>Personal</option>
                <option>Small business</option>
                <option>Enterprise</option>
              </select>
            </div>
            <button type="submit" className="btn-lime w-full">
              Open my account
            </button>
            <p className="text-center text-xs text-mist">
              By continuing you agree to our terms of service and privacy policy.
            </p>
          </form>
          <p className="mt-6 text-center text-sm text-mist">
            Already have an account?{" "}
            <Link href="/signin" className="font-medium text-forest-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
