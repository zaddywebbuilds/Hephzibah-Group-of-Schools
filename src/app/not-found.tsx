import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#FFFDF5] px-4">
      <div className="text-center max-w-lg">
        <div className="text-8xl font-black text-[#102248]/10 leading-none mb-4">404</div>
        <h1 className="text-[#102248] text-3xl font-black mb-4">Page Not Found</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved. Let us help you find what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
            Go to Homepage
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
          </Link>
          <Link href="/contact" className="btn-outline-white bg-[#102248] px-6 py-3.5 rounded-sm text-sm font-bold">
            Contact Us
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
          <Link href="/about" className="hover:text-[#C4891A]">About Us</Link>
          <Link href="/academics" className="hover:text-[#C4891A]">Academics</Link>
          <Link href="/admissions" className="hover:text-[#C4891A]">Admissions</Link>
          <Link href="/gallery" className="hover:text-[#C4891A]">Gallery</Link>
        </div>
      </div>
    </div>
  );
}
