/** The brand name with steam rising from the upright stroke of वा. Colour comes from the text colour. */
export function VaafLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="वाफ">
      <text
        x="120"
        y="178"
        textAnchor="middle"
        fontSize="120"
        fill="currentColor"
        style={{ fontFamily: "var(--font-display)", fontWeight: 750 }}
      >
        वाफ
      </text>
      <path
        d="M112 98c-16-22 14-28 0-46s10-26 2-38"
        fill="none"
        stroke="currentColor"
        strokeWidth="13"
        strokeLinecap="round"
      />
    </svg>
  );
}
