import Link from "next/link";
import Img from "@/components/Img";

export default function NotFound() {
  return (
    <section className="flex flex-col lg:flex-row">
      <div className="bg-[#0C1933] w-full lg:w-[50%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 lg:py-28 min-h-0 lg:min-h-[620px]">
        <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
          Error 404
        </p>
        <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.5rem,5.5vw,4rem)]">
          This page could not
          <br />
          <em className="font-light text-[#D4B36A]">be found.</em>
        </h1>
        <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] mb-10 max-w-[440px]">
          The page you are looking for may have been moved or no longer exists.
          Let us help you find your way back.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Link
            href="/"
            className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:bg-white transition-colors"
          >
            Return Home
          </Link>
          <Link
            href="/contact"
            className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:border-white hover:bg-white/5 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
      <div className="relative w-full lg:w-[50%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[620px]">
        <Img
          src="/images/school-building.jpg"
          alt="The Hephzibah Group of Schools campus"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
