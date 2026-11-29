import Link from "next/link";

interface FireButtonProps {
  href?: string;
  label?: string;
  note?: string;
  className?: string;
}

/**
 * High-urgency primary CTA. The flame treatment and pulse live in globals.css
 * so reduced-motion users get the same colour without the animation.
 */
export default function FireButton({
  href = "#visit",
  label = "Claim a sunset ride",
  note = "2 slots left this week",
  className = "",
}: FireButtonProps) {
  return (
    <div className={`flex flex-col items-start gap-2 ${className}`}>
      <Link
        href={href}
        className="fire-btn group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white transition active:scale-[0.98]"
      >
        <span aria-hidden className="fire-spark h-1.5 w-1.5 rounded-full bg-white" />
        {label}
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      </Link>
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#fb923c]">{note}</span>
    </div>
  );
}
