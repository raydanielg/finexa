"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/solution", label: "Solution" },
  { href: "/integration", label: "Integration" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" aria-label="Finexa home">
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors ${
                pathname === l.href
                  ? "font-semibold text-lime-brand"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/signin" className="text-sm text-white/85 hover:text-white">
            Sign In
          </Link>
          <Link href="/open-account" className="btn-outline-light !py-2.5">
            Open an account
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M3 11L11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="mx-5 rounded-2xl bg-forest-900/95 p-5 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-sm ${
                  pathname === l.href ? "font-semibold text-lime-brand" : "text-white/85"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <hr className="border-white/10" />
            <Link href="/signin" onClick={() => setOpen(false)} className="text-sm text-white/85">
              Sign In
            </Link>
            <Link href="/open-account" onClick={() => setOpen(false)} className="btn-lime !py-2.5">
              Open an account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
