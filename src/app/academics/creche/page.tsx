import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Creche",
  description:
    "Hephzibah Group of Schools Creche section: a nurturing introduction to learning and early development.",
};

export default function CrechePage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[500px]">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 text-white/45 text-[10px] font-bold uppercase tracking-[0.18em] mb-8 hover:text-[#D4B36A] transition-colors w-fit"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            All Sections
          </Link>
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            01 &middot; Creche
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            A gentle beginning.
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[440px]">
            A nurturing introduction to learning, discovery and early
            development for our youngest learners.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
          <Img
            src="/images/teacher-nursery-students.jpg"
            alt="A teacher caring for young children at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* CONTENT */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="w-full lg:w-[54%] px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 flex flex-col justify-center reveal">
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our Approach
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-8 text-[clamp(1.9rem,3.8vw,3rem)]">
            Safe, warm
            <br />
            <em className="font-light">and stimulating.</em>
          </h2>
          <div className="space-y-5 max-w-[540px] mb-10">
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
              Our Creche provides the warmest, most nurturing start to a
              child&apos;s educational journey. We understand that this is a
              special and significant transition, both for children and for
              parents, and we approach it with care, patience and dedication.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Learning happens through exploration, play and gentle guidance.
              Children are supported in developing their early senses, social
              awareness, communication skills and confidence in a safe and
              welcoming environment.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Every child is treated as an individual, with our team attentive
              to their unique pace of development, their needs and their
              personality. We work in close partnership with parents to ensure
              each child settles in well and flourishes from the very beginning.
            </p>
          </div>
          <Link
            href="/admissions"
            className="bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 w-fit hover:bg-[#B08F3F] transition-colors"
          >
            Enquire About Creche Admission
          </Link>
        </div>
        <div className="relative w-full lg:w-[46%] h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[600px]">
          <Img
            src="/images/school-building.jpg"
            alt="The Hephzibah Group of Schools campus and facilities"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover object-center"
          />
        </div>
      </section>
    </>
  );
}
