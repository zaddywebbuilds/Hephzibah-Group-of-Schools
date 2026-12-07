import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore our four educational sections at Hephzibah Group of Schools: Creche, Nursery, Primary and Secondary.",
};

const sections = [
  {
    num: "01",
    name: "Creche",
    sub: "A Gentle Beginning",
    desc: "A nurturing introduction to learning, discovery and early development. Our Creche provides a warm, safe and stimulating environment where the youngest learners begin to explore the world around them.",
    img: "/images/teacher-nursery-students.jpg",
    alt: "A teacher caring for young children at Hephzibah Group of Schools",
    href: "/academics/creche",
  },
  {
    num: "02",
    name: "Nursery",
    sub: "Where Curiosity Comes Alive",
    desc: "Encouraging young learners to explore, express themselves and develop foundational skills. Play-based learning and creative activities build confidence, language and social skills.",
    img: "/images/students-artwork-nursery.jpg",
    alt: "Nursery pupils displaying their artwork",
    href: "/academics/nursery",
  },
  {
    num: "03",
    name: "Primary",
    sub: "Building Strong Foundations",
    desc: "Developing knowledge, confidence, discipline and a lifelong love of learning. Our Primary section provides structured academic instruction alongside character development.",
    img: "/images/students-desks-primary.jpg",
    alt: "Primary pupils at their desks during a lesson",
    href: "/academics/primary",
  },
  {
    num: "04",
    name: "Secondary",
    sub: "Preparing Tomorrow's Leaders",
    desc: "Encouraging academic growth, independent thinking, responsibility and preparation for the future. Secondary students develop the knowledge, discipline and values to thrive in higher education and beyond.",
    img: "/images/students-secondary-class.jpg",
    alt: "Secondary students during a classroom lesson",
    href: "/academics/secondary",
  },
];

export default function AcademicsPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[50%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[520px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Academics
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Every stage.
            <br />
            <em className="font-light text-[#D4B36A]">Every possibility.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            From Creche through Secondary, Hephzibah provides quality education
            at every stage of a child&apos;s development.
          </p>
        </div>
        <div className="relative w-full lg:w-[50%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[520px]">
          <Img
            src="/images/students-writing-primary.jpg"
            alt="Pupils writing during a lesson at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* SECTIONS */}
      {sections.map((s, i) => (
        <section
          key={s.name}
          className={`flex flex-col lg:flex-row ${
            i % 2 === 0 ? "bg-[#F7F4ED]" : "bg-white"
          }`}
        >
          <div
            className={`relative w-full lg:w-[46%] h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[520px] ${
              i % 2 === 1 ? "order-2 lg:order-1" : "order-2"
            }`}
          >
            <Img
              src={s.img}
              alt={s.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-center"
            />
          </div>
          <div
            className={`w-full lg:w-[54%] px-6 sm:px-12 lg:px-16 xl:px-24 py-14 lg:py-24 flex flex-col justify-center reveal ${
              i % 2 === 1 ? "order-1 lg:order-2" : "order-1"
            }`}
          >
            <div className="flex items-baseline gap-3.5 mb-5">
              <span className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em]">
                {s.num}
              </span>
              <span className="text-[#9BA0A8] text-[10px] font-semibold tracking-[0.18em] uppercase">
                {s.sub}
              </span>
            </div>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-6 text-[clamp(2rem,4vw,3.25rem)]">
              {s.name}
            </h2>
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8] mb-9 max-w-[540px]">
              {s.desc}
            </p>
            <Link
              href={s.href}
              className="group inline-flex items-center gap-3 text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#0C1933]/30 pb-2 hover:border-[#B08F3F] hover:text-[#B08F3F] transition-colors"
            >
              Learn About {s.name}
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-[#174C40] px-6 sm:px-12 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[700px] mx-auto text-center reveal">
          <h2 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2rem,4.4vw,3.25rem)]">
            Ready to join our school?
          </h2>
          <p className="text-white/70 text-[16px] lg:text-[17px] leading-[1.75] mb-10">
            Contact us to learn about admission to any of our educational
            sections.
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
