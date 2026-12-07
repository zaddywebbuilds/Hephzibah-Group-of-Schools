import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Secondary",
  description:
    "Hephzibah Group of Schools Secondary section: preparing confident, capable young people for higher education and beyond.",
};

export default function SecondaryPage() {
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
            04 &middot; Secondary
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Preparing
            <br />
            <em className="font-light text-[#D4B36A]">tomorrow&apos;s leaders.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[440px]">
            Academic growth, independent thinking, responsibility and genuine
            preparation for the future.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
          <Img
            src="/images/students-secondary-class.jpg"
            alt="Secondary students during a lesson at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-[#F7F4ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[640px] reveal">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Our Approach
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-8 text-[clamp(1.9rem,3.8vw,3rem)]">
              Academic growth and
              <br />
              <em className="font-light">independent thinking.</em>
            </h2>
            <div className="space-y-5">
              <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
                Our Secondary section builds on the foundations established in
                Primary, developing students into confident, independent and
                academically strong young people who are well prepared for
                higher education and the challenges of adult life.
              </p>
              <p className="text-[#44474D] text-[16px] leading-[1.8]">
                Students are encouraged to think critically, engage deeply with
                their subjects and take personal responsibility for their
                academic progress. Alongside core academic subjects, they
                develop practical skills, leadership qualities and the moral
                strength that defines Hephzibah graduates.
              </p>
              <p className="text-[#44474D] text-[16px] leading-[1.8]">
                Technology, vocational skills and life preparation are
                integrated into our approach, ensuring that Secondary students
                leave Hephzibah equipped with both knowledge and practical
                capability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO PAIR */}
      <section className="grid sm:grid-cols-2 reveal">
        <figure className="m-0 flex flex-col">
          <div className="relative aspect-[4/3]">
            <Img
              src="/images/students-computer-lab.jpg"
              alt="Secondary students working in the computer laboratory"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="bg-[#0C1933] px-6 py-5">
            <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
              Digital Literacy
            </span>
          </figcaption>
        </figure>
        <figure className="m-0 flex flex-col">
          <div className="relative aspect-[4/3]">
            <Img
              src="/images/students-vocational-sewing.jpg"
              alt="Students learning sewing as a vocational skill"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="bg-[#16294a] px-6 py-5">
            <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
              Vocational Skills
            </span>
          </figcaption>
        </figure>
      </section>

      {/* CTA */}
      <section className="bg-[#174C40] px-6 sm:px-12 py-12 sm:py-16 lg:py-20 text-center">
        <Link
          href="/admissions"
          className="inline-block bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-9 py-4 hover:bg-white transition-colors"
        >
          Enquire About Secondary Admission
        </Link>
      </section>
    </>
  );
}
