import Link from "next/link";

export default function MobileActionBar() {
  return (
    <div className="mobile-action-bar md:hidden">
      <a
        href="tel:+2348057924775"
        className="flex-1 flex items-center justify-center gap-2 bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.12em] py-4"
      >
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        Call School
      </a>
      <Link
        href="/admissions"
        className="flex-1 flex items-center justify-center gap-2 bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.12em] py-4"
      >
        Admissions
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  );
}
