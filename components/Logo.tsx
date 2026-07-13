export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path
          d="M13 1.5c3 4.2 7.3 6.5 11.5 6.7-.2 4.2-2.5 8.5-6.7 11.5-4.2-3-6.5-7.3-6.7-11.5C7 8 4.2 9.4 1.5 13 4.5 17.2 8.8 19.5 13 19.7"
          stroke={light ? "#8FE649" : "#0D432E"}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-lg font-semibold tracking-tight ${
          light ? "text-white" : "text-ink"
        }`}
      >
        Finexa
      </span>
    </span>
  );
}
