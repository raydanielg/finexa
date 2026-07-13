const partners = ["Boltshift", "Lightbox", "FeatherDev", "GlobalBank", "Nietzsche"];

const marks = [
  <path key="1" d="M10 2L4 12h5l-2 8 9-12h-5l3-6z" />,
  <path key="2" d="M10 2l8 4v8l-8 4-8-4V6l8-4zm0 4L6 8v4l4 2 4-2V8l-4-2z" />,
  <path key="3" d="M3 5h14M5 9h12M7 13h10M9 17h8" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" />,
  <path key="4" d="M10 2l7 4v8l-7 4-7-4V6l7-4zm0 5a3 3 0 100 6 3 3 0 000-6z" />,
  <path key="5" d="M10 3v14M3 10h14M5 5l10 10M15 5L5 15" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" />,
];

export default function Partners() {
  return (
    <section className="bg-white py-16">
      <div className="container-x text-center">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Our Recent Clients &amp; Partners
        </h2>
        <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 md:grid-cols-5">
          {partners.map((p, i) => (
            <span key={p} className="flex items-center gap-2 text-ink/80">
              <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                {marks[i]}
              </svg>
              <span className="text-base font-bold tracking-tight">{p}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
