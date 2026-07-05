type PrincipleIllustrationProps = {
  variant: "experience" | "field" | "growth";
};

export function PrincipleIllustration({ variant }: PrincipleIllustrationProps) {
  if (variant === "experience") {
    return (
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="社員体験の導線を表す線画">
        <path d="M54 214C96 126 154 88 226 100C286 110 322 156 368 78" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.9" />
        <path d="M54 214C124 176 170 180 232 214C286 244 326 214 370 166" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <circle cx="72" cy="198" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="212" cy="100" r="24" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="350" cy="92" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M72 228v32M212 132v54M350 122v46" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <path d="M40 260h350" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
        <circle cx="146" cy="146" r="5" fill="#c76b4c" />
        <circle cx="270" cy="126" r="5" fill="#c76b4c" />
        <circle cx="314" cy="190" r="4" fill="#c76b4c" />
      </svg>
    );
  }

  if (variant === "field") {
    return (
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="現場実践と対話を表す線画">
        <rect x="58" y="78" width="118" height="82" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="238" y="76" width="118" height="86" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M112 196h190M112 196l-28 52M302 196l28 52" stroke="currentColor" strokeWidth="2" />
        <path d="M86 118h62M268 118h58M86 138h38M268 140h42" stroke="currentColor" strokeWidth="1.4" opacity="0.45" />
        <circle cx="116" cy="56" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="296" cy="54" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M160 72C190 38 222 38 252 72" fill="none" stroke="#c76b4c" strokeWidth="2.5" />
        <path d="M208 86v108" stroke="#c76b4c" strokeWidth="2" opacity="0.8" />
        <circle cx="208" cy="196" r="8" fill="#c76b4c" />
        <path d="M54 248h312" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="成長企業の拡張を表す線画">
      <path d="M72 228h276" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <path d="M92 220V134h76v86M212 220V78h76v142M330 220v-58h42v58" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M108 154h16M108 178h16M108 202h16M140 154h16M140 178h16M140 202h16" stroke="currentColor" strokeWidth="1.6" opacity="0.48" />
      <path d="M228 102h16M228 126h16M228 150h16M228 174h16M260 102h16M260 126h16M260 150h16M260 174h16" stroke="currentColor" strokeWidth="1.6" opacity="0.48" />
      <path d="M112 108C146 58 216 44 258 66C304 90 316 126 360 122" fill="none" stroke="#c76b4c" strokeWidth="2.5" />
      <circle cx="112" cy="108" r="6" fill="#c76b4c" />
      <circle cx="210" cy="54" r="6" fill="#c76b4c" />
      <circle cx="360" cy="122" r="6" fill="#c76b4c" />
      <path d="M52 250h336" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
    </svg>
  );
}
