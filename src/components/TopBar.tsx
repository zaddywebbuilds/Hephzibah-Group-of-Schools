import Link from "next/link";

export default function TopBar() {
  return (
    <div className="bg-[#0C1933] text-white py-2.5 px-4">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-white/70 text-xs tracking-wide">
          <span className="font-medium text-white/60 uppercase tracking-widest text-[10px]">
            Est. September 2009
          </span>
          <a
            href="tel:+2348057924775"
            className="hidden sm:flex items-center gap-2 hover:text-[#D4B36A] transition-colors"
          >
            <svg className="w-3 h-3 text-[#D4B36A] shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            +234 805 792 4775
          </a>
          <a
            href="mailto:okeregbeokiemute@gmail.com"
            className="hidden md:flex items-center gap-2 hover:text-[#D4B36A] transition-colors"
          >
            <svg className="w-3 h-3 text-[#D4B36A] shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            okeregbeokiemute@gmail.com
          </a>
        </div>
        <Link
          href="/admissions"
          className="text-[#D4B36A] text-[11px] font-semibold uppercase tracking-widest border border-[#D4B36A]/40 px-4 py-1.5 hover:border-[#D4B36A] hover:bg-[#D4B36A]/10 transition-all shrink-0"
        >
          Enquire About Admission
        </Link>
      </div>
    </div>
  );
}
