export default function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <section className="green-panel !rounded-none pb-20 pt-36">
      <div className="container-x relative text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-brand">
          {eyebrow}
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          {sub}
        </p>
      </div>
    </section>
  );
}
