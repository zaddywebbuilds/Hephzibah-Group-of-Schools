import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description:
    "Hephzibah Group of Schools celebrates academic performance, good conduct, leadership and commitment through its award ceremony.",
};

const categories = [
  {
    num: "01",
    title: "Academic Performance",
    desc: "Outstanding results and consistent dedication to academic excellence.",
  },
  {
    num: "02",
    title: "Good Conduct",
    desc: "Demonstrating integrity, respect and exemplary behaviour.",
  },
  {
    num: "03",
    title: "Leadership",
    desc: "Students who inspire, motivate and lead by example.",
  },
  {
    num: "04",
    title: "Commitment",
    desc: "Consistent effort, perseverance and determination to succeed.",
  },
  {
    num: "05",
    title: "Creative Achievement",
    desc: "Excellence in arts, creativity and expression.",
  },
  {
    num: "06",
    title: "Parental Support",
    desc: "Celebrating parents and guardians who partner with us in every child's success.",
  },
];

export default function AwardsPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[46%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[540px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Awards &amp; Recognition
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Every achievement
            <br />
            <em className="font-light text-[#D4B36A]">deserves its moment.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            Recognising the achievements, dedication and outstanding
            contributions of our students, teachers and wider school community.
          </p>
        </div>
        <div className="relative w-full lg:w-[54%] h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[540px]">
          <Img
            src="/images/awards-ceremony-crowd.jpg"
            alt="Pupils and families gathered at a Hephzibah awards ceremony"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* CELEBRATION */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="w-full lg:w-[56%] px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 flex flex-col justify-center reveal">
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our Celebration of Excellence
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-8 text-[clamp(1.9rem,3.8vw,3rem)]">
            Celebrating effort.
            <br />
            <em className="font-light">Rewarding excellence.</em>
          </h2>
          <div className="space-y-5 max-w-[560px]">
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
              Our award ceremony is a special and deeply meaningful occasion in
              the Hephzibah calendar. It is a time dedicated to celebrating
              excellence, acknowledging hard work and honouring the outstanding
              achievements of our students across all sections of the school.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              The ceremony recognises students who have demonstrated exceptional
              academic performance, good conduct, leadership and unwavering
              commitment to their studies and to the values of Hephzibah Group
              of Schools.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              It also provides an important opportunity to appreciate the
              dedication of our teachers and the ongoing support of parents and
              guardians, whose involvement is a vital part of every child&apos;s
              success.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Guided by our motto, Knowledge and Excellence, we continue to
              celebrate success and inspire every learner to reach greater
              heights.
            </p>
          </div>
        </div>
        <div className="relative w-full lg:w-[44%] h-[380px] sm:h-[480px] lg:h-auto lg:min-h-[680px]">
          <Img
            src="/images/proprietress-speaking.jpg"
            alt="The Proprietress addressing the school at a ceremony"
            fill
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[#0C1933] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[620px] mb-12 reveal">
            <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              What We Recognise
            </p>
            <h2 className="text-white font-display font-normal leading-[1.03] text-[clamp(2rem,4vw,3.25rem)]">
              Areas of excellence
              <br />
              <em className="font-light text-[#D4B36A]">we celebrate.</em>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12 reveal">
            {categories.map((c) => (
              <div
                key={c.num}
                className="border-r border-b border-white/12 px-7 py-9 lg:px-9 lg:py-11"
              >
                <div className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em] mb-5">
                  {c.num}
                </div>
                <h3 className="text-white font-display text-[23px] font-normal mb-3 leading-snug">
                  {c.title}
                </h3>
                <p className="text-white/50 text-[14px] leading-[1.75]">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#174C40] px-6 sm:px-12 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[700px] mx-auto text-center reveal">
          <h2 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2rem,4.4vw,3.25rem)]">
            Be part of the Hephzibah story.
          </h2>
          <p className="text-white/70 text-[16px] lg:text-[17px] leading-[1.75] mb-10">
            Enrol your child in a school that celebrates every achievement and
            inspires every learner to reach their full potential.
          </p>
          <Link
            href="/admissions"
            className="inline-block bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-9 py-4 hover:bg-white transition-colors"
          >
            Enquire About Admission
          </Link>
        </div>
      </section>
    </>
  );
}
