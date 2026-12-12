export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden>
      <path d="M6 22c9-9 17 9 26 0s17 9 26 0" stroke="#F5614F" /><path d="M6 36c9-9 17 9 26 0s17 9 26 0" stroke="#0E9F8E" />
      <path d="M6 50c9-9 17 9 26 0s17 9 26 0" stroke="currentColor" opacity=".45" />
    </svg>
  );
}
export function Logo({ className = "" }: { className?: string }) {
  return <span className={"inline-flex items-center gap-2 font-display font-semibold tracking-[0.18em] " + className}><Mark /> ANVESAK</span>;
}
