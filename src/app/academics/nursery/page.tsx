import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nursery",
  description:
    "Hephzibah Group of Schools Nursery section: where curiosity comes alive through play, discovery and early learning.",
};

export default function NurseryPage() {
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
            02 &middot; Nursery
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Where curiosity
            <br />
            <em className="font-light text-[#D4B36A]">comes alive.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[440px]">
            Encouraging young learners to explore, express themselves and
            develop the foundations they will build on for years to come.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
          <Img
            src="/images/students-classroom-nursery.jpg"
            alt="Nursery pupils in their classroom at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* CONTENT */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="relative w-full lg:w-[46%] h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[600px] order-2 lg:order-1">
          <Img
            src="/images/students-artwork-nursery.jpg"
            alt="Nursery pupils presenting their artwork"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover object-center"
          />
        </div>
        <div className="w-full lg:w-[54%] px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 flex flex-col justify-center order-1 lg:order-2 reveal">
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our Approach
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-8 text-[clamp(1.9rem,3.8vw,3rem)]">
            Foundations through
            <br />
            <em className="font-light">play and discovery.</em>
          </h2>
          <div className="space-y-5 max-w-[540px] mb-10">
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
              Our Nursery section is a vibrant and creative environment where
              young learners are encouraged to explore, ask questions and
              discover the world at their own pace. The early years are a
              critical time for cognitive, social and emotional development.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Through guided play, creative activities, storytelling and
              structured learning, children develop language skills, numeracy
              awareness, social confidence and the foundational abilities they
              will build on through their entire educational journey.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Our teachers create a classroom environment that is engaging and
              stimulating, where every child feels valued, capable and excited
              to learn.
            </p>
          </div>
          <Link
            href="/admissions"
            className="bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 w-fit hover:bg-[#B08F3F] transition-colors"
          >
            Enquire About Nursery Admission
          </Link>
        </div>
      </section>
    </>
  );
}
