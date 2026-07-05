type BrandLogoProps = {
  tone?: "light" | "dark";
};

export function BrandLogo({ tone = "light" }: BrandLogoProps) {
  const isDark = tone === "dark";
  const wordColor = isDark ? "text-white" : "text-ink";
  const mutedWordColor = isDark ? "text-white/70" : "text-ink/58";

  return (
    <span className="inline-flex items-center">
      <span className="relative inline-flex items-baseline text-[1.12rem] font-semibold leading-none tracking-normal">
        <span className={wordColor}>Luma</span>
        <span className={mutedWordColor}>Works</span>
        <span className="absolute -right-2.5 -top-1 h-3 w-1 rotate-45 rounded-full bg-clay" aria-hidden="true" />
        <span className={`absolute left-0 top-[1.55rem] h-px w-full ${isDark ? "bg-white/18" : "bg-ink/18"}`} aria-hidden="true" />
      </span>
    </span>
  );
}
