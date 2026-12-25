interface BrandLogoProps {
  className?: string;
}

/**
 * Lineer Rehber — Seçenek 4 ([L] Köşeli Arma) brand mark.
 */
export function BrandLogo({ className = 'brand-logo-svg' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="158,36 354,36 476,158 476,354 354,476 158,476 36,354 36,158"
        fill="#192731"
        stroke="#35506B"
        strokeWidth="6"
      />
      <polygon
        points="168,58 344,58 454,168 454,344 344,454 168,454 58,344 58,168"
        fill="none"
        stroke="#F4EFE6"
        strokeOpacity="0.26"
        strokeWidth="4"
      />
      <path d="M 122 144 H 172 V 170 H 150 V 342 H 172 V 368 H 122 Z" fill="#D96B4B" />
      <path d="M 340 144 H 390 V 368 H 340 V 342 H 362 V 170 H 340 Z" fill="#D96B4B" />
      <path d="M 202 164 H 244 V 310 H 314 V 348 H 202 Z" fill="#F4EFE6" />
      <rect x="268" y="164" width="46" height="46" rx="9" fill="#D96B4B" />
    </svg>
  );
}
