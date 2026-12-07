import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Primary",
  description:
    "Hephzibah Group of Schools Primary section: building strong academic foundations alongside character and discipline.",
};

export default function PrimaryPage() {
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
            03 &middot; Primary
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Building a
            <br />
            <em className="font-light text-[#D4B36A]">foundation for life.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[440px]">
            Developing knowledge, confidence, discipline and a lifelong love of
            learning.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
          <Img
            src="/images/students-desks-primary.jpg"
            alt="Primary pupils at their desks at Hephzibah Group of Schools"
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
          <div className="max-w-[640px] mb-12 lg:mb-16 reveal">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Our Approach
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-8 text-[clamp(1.9rem,3.8vw,3rem)]">
              Academic excellence
              <br />
              <em className="font-light">with character.</em>
            </h2>
            <div className="space-y-5">
              <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
                Our Primary section is where the core foundations of academic
                achievement are established. Children develop literacy,
                numeracy, critical thinking and a broad range of knowledge
                across key subject areas, taught in a structured and disciplined
                environment that sets high but achievable expectations.
              </p>
              <p className="text-[#44474D] text-[16px] leading-[1.8]">
                Alongside academic instruction, our Primary students are guided
                in developing self-discipline, responsibility, respect for
                others and the confidence to participate fully in their
                learning. Strong character and strong academics grow together.
              </p>
              <p className="text-[#44474D] text-[16px] leading-[1.8]">
                Our teachers are committed to making learning engaging and
                meaningful, helping every child to develop a genuine love of
                knowledge that will serve them throughout their education and
                beyond.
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
              src="/images/students-primary-writing.jpg"
              alt="Primary pupils working through written exercises"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="bg-[#0C1933] px-6 py-5">
            <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
              Structured Learning
            </span>
          </figcaption>
        </figure>
        <figure className="m-0 flex flex-col">
          <div className="relative aspect-[4/3]">
            <Img
              src="/images/students-writing-primary.jpg"
              alt="Primary pupils concentrating during a lesson"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="bg-[#16294a] px-6 py-5">
            <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
              Focus and Discipline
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
          Enquire About Primary Admission
        </Link>
      </section>
    </>
  );
}
