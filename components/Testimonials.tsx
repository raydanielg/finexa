const reviews = [
  {
    name: "Aniskon Qulra",
    role: "Digital product designer",
    rating: 5,
    body: "Finexa was the perfect setup for managing my studio finances. It is helpful for anyone seeking clarity over cash flow. For someone new to finance tools it is exactly what you should be looking for — and the support was excellent.",
  },
  {
    name: "John Smith",
    role: "Small business owner",
    rating: 4,
    body: "I found Finexa to be the ideal setup for tracking income and expenses across my two shops. It's just what newcomers need when unfamiliar with finance software. A great choice for teams that want reports without spreadsheets.",
  },
  {
    name: "Alixona Mike",
    role: "Freelance consultant",
    rating: 3,
    body: "Finexa perfectly showcased where my money goes each month, making it a top pick for freelancers. It's especially helpful for beginners — the dashboards turned my messy invoices into something I actually understand.",
  },
  {
    name: "Alexender Drobo",
    role: "Digital product designer",
    rating: 5,
    body: "The savings goals feature was a fantastic setup for our family budget, making it a valuable resource for anyone serious about planning. Exactly what novices need when they're not familiar with financial planning tools.",
  },
  {
    name: "Jonson Batler",
    role: "Startup founder",
    rating: 3,
    body: "Finexa was a fantastic setup for our runway tracking, making it a valuable tool for anyone raising a round. The support and onboarding were great, and the recurring expense tracking saved us hours every month.",
  },
  {
    name: "Aleso Quarra",
    role: "Operations manager",
    rating: 5,
    body: "Easy setup, clear dashboards, and a genuinely useful export feature. For someone who is new to finance ops it is exactly what you should be looking for. Received great support and a user-friendly delivery method.",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-1" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i < n ? "#101613" : "#D9DED9"} aria-hidden>
          <path d="M7 1l1.8 3.8 4.2.6-3 3 .7 4.1L7 10.6 3.3 12.5l.7-4.1-3-3 4.2-.6L7 1z" />
        </svg>
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <div className="text-center">
          <h2 className="section-title">Building Trust Through Excellence</h2>
          <p className="section-sub">
            Real feedback from clients who&apos;ve experienced measurable
            success in their financial journey.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="card flex flex-col p-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <Stars n={r.rating} />
                <span className="text-sm font-medium text-ink">{r.rating}.0 ratings</span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-mist">{r.body}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-xs font-semibold text-white">
                  {r.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{r.name}</span>
                  <span className="block text-xs text-mist">{r.role}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
