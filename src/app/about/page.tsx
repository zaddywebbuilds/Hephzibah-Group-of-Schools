import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hephzibah Group of Schools: our history, educational philosophy and founding vision since September 2009.",
};

const philosophy = [
  {
    num: "01",
    title: "Academic Excellence",
    desc: "Sound academic instruction that equips every learner with knowledge and intellectual confidence.",
  },
  {
    num: "02",
    title: "Moral Values",
    desc: "Promoting good moral values and preparing learners to become responsible, productive members of society.",
  },
  {
    num: "03",
    title: "Character Formation",
    desc: "Building character through discipline, integrity and a commitment to doing what is right.",
  },
  {
    num: "04",
    title: "Discipline",
    desc: "A structured environment that cultivates self-discipline and accountability in every learner.",
  },
  {
    num: "05",
    title: "Talent Development",
    desc: "Creating space for children to discover their unique abilities and develop their individual strengths.",
  },
  {
    num: "06",
    title: "Life Skills",
    desc: "Preparing students for life beyond the classroom through practical, essential life skills.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[520px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            About Us
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.5rem,5.5vw,4.25rem)]">
            Our story.
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            The values, history and founding vision that have shaped Hephzibah
            Group of Schools since September 2009.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[520px]">
          <Img
            src="/images/school-building.jpg"
            alt="The Hephzibah Group of Schools campus"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* HISTORY */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="relative w-full lg:w-[44%] h-[270px] sm:h-[440px] lg:h-auto lg:min-h-[620px] order-2 lg:order-1">
          <Img
            src="/images/teacher-nursery-students.jpg"
            alt="A teacher working with young pupils at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="object-cover object-center"
          />
        </div>
        <div className="w-full lg:w-[56%] px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 flex flex-col justify-center order-1 lg:order-2 reveal">
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our History
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-8 text-[clamp(2rem,4vw,3.25rem)]">
            Founded on a commitment
            <br />
            <em className="font-light">to quality education.</em>
          </h2>
          <div className="space-y-5 max-w-[560px]">
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
              Hephzibah Group of Schools was established in September 2009 by
              Pastor Mrs. Okeregbe Okiemute Elizabeth, a retired Permanent
              Secretary of the Post Primary Education Board (PPEB), Asaba, Delta
              State.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              The school was founded out of a strong commitment to providing
              quality education and contributing to the academic and moral
              development of young people. From its inception, Hephzibah has
              been guided by the belief that education should go beyond
              classroom learning to include character formation, discipline,
              confidence and the development of essential life skills.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Over the years, the school has continued to provide educational
              opportunities through its Creche, Nursery, Primary and Secondary
              sections, creating a learning environment where children are
              encouraged to discover their abilities, develop their talents and
              strive for excellence.
            </p>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-12 lg:px-16 pt-16 lg:pt-24 pb-10 lg:pb-14">
          <div className="max-w-[620px] reveal">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Our Philosophy
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] text-[clamp(2rem,4vw,3.25rem)]">
              What we stand for.
            </h2>
          </div>
        </div>
        <div className="max-w-[1320px] mx-auto px-6 sm:px-12 lg:px-16 pb-16 lg:pb-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E8E4DA] reveal">
            {philosophy.map((item) => (
              <div
                key={item.num}
                className="border-r border-b border-[#E8E4DA] px-7 py-9 lg:px-9 lg:py-11"
              >
                <div className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em] mb-5">
                  {item.num}
                </div>
                <h3 className="text-[#0C1933] font-display text-[24px] font-normal mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[#6B6E75] text-[14px] leading-[1.75]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOTTO */}
      <section className="flex flex-col lg:flex-row bg-[#0C1933]">
        <div className="w-full lg:w-[50%] px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 flex flex-col justify-center reveal">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our Motto
          </p>
          <h2 className="text-white font-display font-normal leading-[1.02] mb-7 text-[clamp(2.25rem,4.6vw,3.75rem)]">
            Knowledge and
            <br />
            <em className="font-light text-[#D4B36A]">Excellence.</em>
          </h2>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.8] mb-10 max-w-[480px]">
            Guided by our motto, Hephzibah Group of Schools continues to pursue
            its vision of nurturing young minds and building a strong foundation
            for a brighter future.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/proprietress"
              className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:bg-white transition-colors"
            >
              Meet Our Proprietress
            </Link>
            <Link
              href="/admissions"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:border-white hover:bg-white/5 transition-all"
            >
              Enquire About Admission
            </Link>
          </div>
        </div>
        <div className="relative w-full lg:w-[50%] h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[540px]">
          <Img
            src="/images/students-secondary-class.jpg"
            alt="Secondary students during a lesson at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </section>
    </>
  );
}
