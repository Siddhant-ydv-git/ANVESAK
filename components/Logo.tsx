import Image from "next/image";

export function Mark({ size = 28 }: { size?: number }) {
  return (
    <span className="relative block shrink-0" style={{ width: size, height: size }}>
      <Image
        src="/assets/anvesak-usv.png"
        alt=""
        fill
        sizes={`${size}px`}
        className="object-contain"
        aria-hidden
      />
    </span>
  );
}
export function Logo({ className = "" }: { className?: string }) {
  return <span className={"inline-flex items-center gap-2 font-display font-semibold tracking-[0.18em] " + className}><Mark /> ANVESAK</span>;
}
