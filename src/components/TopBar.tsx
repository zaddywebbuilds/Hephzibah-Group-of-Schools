import Link from "next/link";

export default function TopBar() {
  return (
    <div className="bg-[#102248] text-white text-sm py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/80 text-xs">
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#C4891A]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
            </svg>
            Established in September 2009
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#C4891A]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            <a href="tel:+2348057924775" className="hover:text-[#C4891A] transition-colors">+234 805 792 4775</a>
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#C4891A]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <a href="mailto:okeregbeokiemute@gmail.com" className="hover:text-[#C4891A] transition-colors">okeregbeokiemute@gmail.com</a>
          </span>
          <span className="hidden lg:flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-[#C4891A]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <a href="mailto:elokes2000@yahoo.com" className="hover:text-[#C4891A] transition-colors">elokes2000@yahoo.com</a>
          </span>
        </div>
        <Link
          href="/admissions"
          className="btn-gold text-xs px-4 py-2 rounded-sm font-semibold flex items-center gap-1.5 shrink-0"
        >
          Enquire About Admission
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
