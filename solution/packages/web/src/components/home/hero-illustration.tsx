import { useId } from "react";

export function HeroIllustration({
  className,
}: {
  className?: string | undefined;
}) {
  const rawId = useId();
  const stampTextId = `stamp-text-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 420 340"
      role="img"
      aria-label="Уведомление о прибытии с отметкой о постановке на учёт"
      className={className}
    >
      <rect x="36" y="28" width="348" height="284" rx="44" fill="#e9effd" />
      <path
        d="M64 96v16M56 104h16"
        stroke="#b9cbf3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="376"
        cy="76"
        r="9"
        stroke="#b9cbf3"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="52" cy="256" r="5" fill="#b9cbf3" />
      <g transform="rotate(-4 210 165)">
        <rect
          x="120"
          y="50"
          width="180"
          height="232"
          rx="14"
          fill="white"
          stroke="#dbe3f5"
          strokeWidth="2"
        />
        <rect x="140" y="74" width="96" height="12" rx="6" fill="#0d4cd3" />
        <rect x="140" y="94" width="64" height="9" rx="4.5" fill="#cbd5e1" />
        <rect x="140" y="116" width="140" height="2" rx="1" fill="#e4eaf6" />
        <rect x="140" y="134" width="46" height="8" rx="4" fill="#e4eaf6" />
        <rect x="200" y="134" width="80" height="8" rx="4" fill="#cbd5e1" />
        <rect x="140" y="160" width="46" height="8" rx="4" fill="#e4eaf6" />
        <rect x="200" y="160" width="64" height="8" rx="4" fill="#cbd5e1" />
        <rect x="140" y="186" width="46" height="8" rx="4" fill="#e4eaf6" />
        <rect x="200" y="186" width="72" height="8" rx="4" fill="#cbd5e1" />
        <rect x="140" y="238" width="140" height="2" rx="1" fill="#e4eaf6" />
        <path
          d="M152 230c8-10 16-10 22-2s12 8 20-2"
          stroke="#0d4cd3"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <circle cx="132" cy="262" r="24" fill="#178247" />
      <path
        d="M122 262l7 7 13-14"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <g transform="rotate(14 302 240)">
        <circle
          cx="302"
          cy="240"
          r="56"
          stroke="#e21e45"
          strokeWidth="5"
          fill="none"
          opacity="0.92"
        />
        <circle
          cx="302"
          cy="240"
          r="36"
          stroke="#e21e45"
          strokeWidth="2"
          fill="none"
          opacity="0.92"
        />
        <path
          id={stampTextId}
          d="M 257 240 A 45 45 0 1 1 347 240 A 45 45 0 1 1 257 240"
          fill="none"
        />
        <text fill="#e21e45" fontSize="11" fontWeight="600" opacity="0.92">
          <textPath
            href={`#${stampTextId}`}
            textLength="282"
            lengthAdjust="spacingAndGlyphs"
          >
            ПОСТАВЛЕН НА УЧЁТ • ПОСТАВЛЕН НА УЧЁТ •
          </textPath>
        </text>
        <path
          d="M290 240l9 9 16-18"
          stroke="#e21e45"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.92"
        />
        <path
          d="M284 268h36"
          stroke="#e21e45"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.92"
        />
      </g>
    </svg>
  );
}
