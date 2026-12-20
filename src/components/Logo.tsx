import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`} aria-label="Bertaga Box — página inicial">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="#0b0f1a" stroke="#ffcb05" strokeWidth="3" />
        <path d="M2 20a18 18 0 0 1 36 0z" fill="#ee1515" />
        <rect x="2" y="18.5" width="36" height="3" fill="#0b0f1a" />
        <circle cx="20" cy="20" r="6" fill="#fff" stroke="#0b0f1a" strokeWidth="3" />
      </svg>
      <span className="font-display text-xl font-black leading-none tracking-tight text-white">
        Bertaga<span className="text-volt"> Box</span>
      </span>
    </Link>
  );
}
