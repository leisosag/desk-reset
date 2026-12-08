export default function CircularProgress({ progress }) {
  const fraction = Math.min(1, Math.max(0, progress));

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      className="-rotate-90"
      aria-hidden="true"
    >
      <circle cx="28" cy="28" r="24" fill="none" stroke="var(--color-border-muted)" strokeWidth="4" />
      {fraction > 0 && (
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="var(--color-teal)"
          strokeWidth="4"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - fraction}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      )}
    </svg>
  );
}
