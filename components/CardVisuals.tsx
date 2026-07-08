import Image from "next/image";

type ServiceVisualProps = {
  index: number;
};

type SeminarVisualProps = {
  index: number;
};

export function ServiceVisual({ index }: ServiceVisualProps) {
  if (index === 0) {
    return (
      <div className="relative h-64 overflow-hidden bg-ink">
        <Image
          src="/images/lumaworks-hero.png"
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center opacity-80 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/48 to-transparent" />
        <div className="absolute inset-0 bg-ink/20 mix-blend-multiply" />
        <div className="absolute bottom-7 left-7 h-16 w-40 border border-white/70" />
        <div className="absolute bottom-12 left-12 h-2 w-2 rounded-full bg-clay" />
        <div className="absolute right-8 top-8 text-7xl font-semibold leading-none text-white/16">0{index + 1}</div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative h-64 overflow-hidden bg-white text-ink">
        <div className="absolute inset-0 [background-image:linear-gradient(#0b0b0d_1px,transparent_1px),linear-gradient(90deg,#0b0b0d_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
        <svg viewBox="0 0 520 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M56 194C116 96 204 78 274 122C342 164 394 154 464 70" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M96 210h314" stroke="currentColor" strokeWidth="2" opacity="0.35" />
          <circle cx="116" cy="156" r="34" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="268" cy="124" r="40" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="412" cy="102" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="198" cy="104" r="7" fill="#c76b4c" />
          <circle cx="344" cy="152" r="7" fill="#c76b4c" />
        </svg>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="relative h-64 overflow-hidden bg-white text-ink">
        <div className="absolute inset-0 [background-image:radial-gradient(#0b0b0d_1px,transparent_1px)] [background-size:18px_18px] opacity-20" />
        <svg viewBox="0 0 520 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M86 214V86h88v128M224 214V48h96v166M370 214v-74h58v74" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M72 222h376" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <path d="M98 68C160 28 236 32 288 68C336 102 374 112 432 76" fill="none" stroke="#c76b4c" strokeWidth="4" />
          <circle cx="98" cy="68" r="7" fill="#c76b4c" />
          <circle cx="288" cy="68" r="7" fill="#c76b4c" />
          <circle cx="432" cy="76" r="7" fill="#c76b4c" />
          <path d="M112 114h36M112 142h36M112 170h36M250 84h42M250 112h42M250 140h42M250 168h42" stroke="currentColor" strokeWidth="2" opacity="0.42" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-64 overflow-hidden bg-white text-ink">
      <div className="absolute inset-0 [background-image:linear-gradient(135deg,#0b0b0d_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.14]" />
      <svg viewBox="0 0 520 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M90 84h132v84H90zM300 74h118v96H300z" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M134 206h230M134 206l-34 48M364 206l36 48" stroke="currentColor" strokeWidth="3" />
        <path d="M222 126C250 82 276 82 300 126" fill="none" stroke="#c76b4c" strokeWidth="4" />
        <path d="M260 126v80" stroke="#c76b4c" strokeWidth="3" />
        <circle cx="260" cy="206" r="8" fill="#c76b4c" />
        <path d="M116 116h70M116 140h46M326 110h56M326 136h38" stroke="currentColor" strokeWidth="2" opacity="0.42" />
      </svg>
    </div>
  );
}

export function SeminarVisual({ index }: SeminarVisualProps) {
  if (index === 0) {
    return (
      <div className="relative h-56 overflow-hidden bg-white text-ink">
        <div className="absolute inset-0 [background-image:linear-gradient(90deg,#0b0b0d_1px,transparent_1px)] [background-size:26px_26px] opacity-20" />
        <svg viewBox="0 0 420 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M58 178C104 92 168 74 226 112C280 148 316 132 362 70" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="98" cy="132" r="28" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="226" cy="112" r="34" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="344" cy="82" r="24" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="286" cy="146" r="7" fill="#c76b4c" />
        </svg>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative h-56 overflow-hidden bg-white text-ink">
        <div className="absolute inset-0 [background-image:linear-gradient(#0b0b0d_1px,transparent_1px),linear-gradient(90deg,#0b0b0d_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.16]" />
        <svg viewBox="0 0 420 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M82 170C126 102 164 92 214 122C260 150 300 132 348 84" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M92 184h238" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <rect x="92" y="92" width="78" height="58" fill="none" stroke="currentColor" strokeWidth="3" />
          <rect x="248" y="82" width="82" height="72" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="214" cy="122" r="7" fill="#c76b4c" />
          <circle cx="348" cy="84" r="7" fill="#c76b4c" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-56 overflow-hidden bg-white text-ink">
      <div className="absolute inset-0 [background-image:radial-gradient(#0b0b0d_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
      <svg viewBox="0 0 420 240" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M86 170h248M126 170V86h66v84M230 170V54h76v116" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M110 66C156 38 212 36 254 58C292 78 314 96 356 82" fill="none" stroke="#c76b4c" strokeWidth="4" />
        <circle cx="110" cy="66" r="7" fill="#c76b4c" />
        <circle cx="254" cy="58" r="7" fill="#c76b4c" />
        <circle cx="356" cy="82" r="7" fill="#c76b4c" />
      </svg>
    </div>
  );
}
