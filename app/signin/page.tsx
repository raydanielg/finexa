import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <section className="green-panel !rounded-none min-h-screen pb-24 pt-36">
      <div className="container-x relative flex justify-center">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-float sm:p-10">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Welcome back</h1>
          <p className="mt-2 text-sm text-mist">Sign in to manage your money with Finexa.</p>

          <form className="mt-8 space-y-4" action="#">
            <div>
              <label htmlFor="email" className="text-xs font-medium text-ink">Email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-medium text-ink">Password</label>
                <a href="#" className="text-xs text-forest-700 hover:underline">Forgot password?</a>
              </div>
              <input
                id="password"
                type="password"
                required
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600 focus:bg-white"
              />
            </div>
            <button type="submit" className="btn-dark w-full !bg-forest-800">
              Sign In
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-xs text-mist">
            <span className="h-px flex-1 bg-line" /> or continue with <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn rounded-xl border border-line text-sm text-ink hover:bg-cream">Google</button>
            <button className="btn rounded-xl border border-line text-sm text-ink hover:bg-cream">Apple</button>
          </div>

          <p className="mt-8 text-center text-sm text-mist">
            New to Finexa?{" "}
            <Link href="/open-account" className="font-medium text-forest-700 hover:underline">
              Open an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
