import { BANK_SHORT } from "@/lib/brand";
import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" aria-label="Home" className="flex items-center gap-3">
      <svg viewBox="0 0 120 80" className="h-[66px] w-[100px]" aria-hidden="true">
        <path
          d="M22 56C10 36 24 10 52 8c22-1 38 12 40 30"
          fill="none"
          stroke="var(--brand-orange)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M30 30c-6 10-2 22 8 28"
          fill="none"
          stroke="var(--brand-orange-light)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M6 58c18 16 52 14 74 0 8-5 14-10 22-12"
          fill="none"
          stroke="var(--teal-dark)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M40 66c20 2 40-4 70-22"
          fill="none"
          stroke="var(--leaf)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none text-navy">
        <span className="text-[13px] font-medium tracking-[0.2em] uppercase">Bank of</span>
        <span className="text-[24px] font-semibold tracking-tight">{BANK_SHORT}</span>
      </span>
    </Link>
  );
}
