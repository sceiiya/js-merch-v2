interface BrandLogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  showWordmark?: boolean;
  label?: string;
}

export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#1d4a18" />
      <rect x="3" y="3" width="58" height="58" rx="12" fill="#245D1E" />
      <path
        fill="#81d179"
        d="M21.05 43.76Q16.84 43.76 14.42 41.55Q12 39.35 12 35.27V33.69H17.53V35.36Q17.53 37.3 18.49 38.29Q19.44 39.29 21.05 39.29Q22.67 39.29 23.61 38.29Q24.55 37.3 24.55 35.34V16.36H30.03V35.25Q30.03 39.35 27.64 41.55Q25.24 43.76 21.05 43.76Z"
      />
      <path
        fill="#fffbf2"
        d="M45.56 43.79Q40.68 43.79 37.77 41.55Q34.86 39.31 34.75 35.01H40.14Q40.28 37.06 41.78 38.09Q43.27 39.11 45.51 39.11Q47.72 39.11 49.07 38.16Q50.42 37.21 50.42 35.66Q50.42 34.27 49.2 33.52Q47.97 32.78 45.76 32.24L42.78 31.49Q39.36 30.66 37.41 28.87Q35.47 27.08 35.47 24.15Q35.47 21.7 36.79 19.86Q38.1 18.03 40.4 17.02Q42.69 16 45.63 16Q48.63 16 50.86 17.02Q53.09 18.05 54.34 19.87Q55.59 21.7 55.63 24.07H50.28Q50.13 22.44 48.89 21.55Q47.65 20.66 45.58 20.66Q43.46 20.66 42.3 21.54Q41.15 22.42 41.15 23.78Q41.15 25.29 42.45 26.03Q43.75 26.78 45.47 27.19L47.92 27.79Q50.19 28.32 52.02 29.31Q53.85 30.29 54.92 31.86Q55.99 33.43 55.99 35.7Q55.99 39.38 53.24 41.59Q50.49 43.79 45.56 43.79Z"
      />
      <rect x="16" y="49.5" width="32" height="3.5" rx="1.75" fill="#81d179" />
    </svg>
  );
}

export default function BrandLogo({
  className = 'inline-flex items-center gap-2',
  markClassName = 'h-9 w-9',
  wordmarkClassName = 'text-xl font-bold tracking-wide text-[#81d179]',
  showWordmark = true,
  label = 'JS Merch',
}: BrandLogoProps) {
  return (
    <span className={className}>
      <BrandMark className={markClassName} />
      {showWordmark ? <span className={wordmarkClassName}>{label}</span> : <span className="sr-only">{label}</span>}
    </span>
  );
}
