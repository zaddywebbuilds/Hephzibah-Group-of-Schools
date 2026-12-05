import Link from "next/link";

export default function MobileActionBar() {
  return (
    <div className="mobile-action-bar md:hidden">
      <a
        href="tel:+2348057924775"
        className="flex-1 flex items-center justify-center gap-2 bg-[#102248] text-white text-sm font-semibold py-4"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        Call School
      </a>
      <Link
        href="/admissions"
        className="flex-1 flex items-center justify-center gap-2 bg-[#C4891A] text-white text-sm font-semibold py-4"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Apply Now
      </Link>
    </div>
  );
}
