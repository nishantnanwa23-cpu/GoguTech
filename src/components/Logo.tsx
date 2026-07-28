import Link from "next/link";
import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Gogu Technologies — home"
    >
      <Image
        src="/gogu-icon.png"
        alt=""
        width={179}
        height={185}
        priority
        className="h-8 w-auto shrink-0"
      />
      <span className="font-display leading-tight">
        <span className="block text-[15px] font-bold tracking-tight">GOGU</span>
        <span className="block text-[9px] font-medium uppercase tracking-[0.25em] opacity-60">
          Technologies
        </span>
      </span>
    </Link>
  );
}
