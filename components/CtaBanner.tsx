import PhoneMockup from "./PhoneMockup";

function StoreButton({ top, bottom }: { top: string; bottom: string }) {
  return (
    <a
      href="#"
      className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 transition-colors hover:bg-white/10"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d="M4 2l10 8L4 18V2z" />
      </svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] text-white/70">{top}</span>
        <span className="block text-sm font-semibold">{bottom}</span>
      </span>
    </a>
  );
}

export default function CtaBanner() {
  return (
    <section className="bg-cream pb-24">
      <div className="container-x">
        <div className="green-panel grid items-end gap-10 overflow-hidden px-8 pt-12 sm:px-12 lg:grid-cols-2">
          <div className="relative pb-12">
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Enhance your business potential by partnering with us.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Quickly grow your portfolio with us, supported by an easy,
              user-friendly application.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-white">
              <StoreButton top="Get it on" bottom="Google Play" />
              <StoreButton top="Download on the" bottom="App Store" />
            </div>
          </div>
          <div className="relative -mb-24 hidden justify-center lg:flex">
            <PhoneMockup compact />
          </div>
        </div>
      </div>
    </section>
  );
}
