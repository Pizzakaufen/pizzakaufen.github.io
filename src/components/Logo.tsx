/** Monogramm „H“ — zwei Stämme mit geneigter Querachse. */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Logo Hagen"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="7"
        stroke="currentColor"
        strokeOpacity="0.16"
      />
      <g stroke="currentColor" strokeWidth="2.15" strokeLinecap="square">
        <path d="M10.5 9v14" />
        <path d="M21.5 9v14" />
      </g>
      <path
        d="M10.5 16.8h11"
        stroke="var(--accent-color)"
        strokeWidth="2.15"
        strokeLinecap="square"
      />
    </svg>
  );
}
