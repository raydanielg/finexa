import Link from "next/link";
import Logo from "./Logo";

const quickLinks = [
  { label: "About us", href: "/solution" },
  { label: "Blog standard", href: "/features" },
  { label: "Projects", href: "/integration" },
  { label: "Services", href: "/features" },
  { label: "Team", href: "/solution" },
];

const services = [
  "Wealth management",
  "Risk & compliance",
  "Fraud & protect",
  "Retirement solutions",
  "Expert consultants",
];

const socials = ["facebook", "linkedin", "twitter", "instagram", "youtube"];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
            Effortlessly integrate your favorite tools and apps to create a
            streamlined workflow. Manage everything in one place, boost
            efficiency, and enjoy a seamless experience.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-700/30 text-forest-700 transition-colors hover:bg-forest-700 hover:text-white"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                  <circle cx="6" cy="6" r="4.5" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Quick Links</h4>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-mist transition-colors hover:text-forest-700">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Services</h4>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s}>
                <Link href="/features" className="text-sm text-mist transition-colors hover:text-forest-700">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Subscribe now</h4>
          <p className="mt-5 text-sm leading-relaxed text-mist">
            Get product news, tips and financial insights delivered to your inbox.
          </p>
          <form className="mt-5 flex gap-2" action="#">
            <input
              type="email"
              required
              placeholder="Enter email address"
              className="w-full rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-forest-600"
            />
            <button className="btn-dark !bg-forest-800 !px-5 !py-2.5" type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-mist">
        © 2026 Finexa. All rights reserved.
      </div>
    </footer>
  );
}
