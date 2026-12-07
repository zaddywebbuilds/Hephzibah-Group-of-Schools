import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Life",
  description:
    "School life at Hephzibah Group of Schools: learning, creativity, practical skills, community and belonging.",
};

const grid = [
  {
    src: "/images/students-artwork-nursery.jpg",
    alt: "Pupils presenting the artwork they have made",
    caption: "Creative Expression",
    span: "lg:col-span-7",
    height: "aspect-[16/10] lg:aspect-[16/9]",
  },
  {
    src: "/images/students-computer-lab.jpg",
    alt: "Students working at computers in the laboratory",
    caption: "Digital Skills",
    span: "lg:col-span-5",
    height: "aspect-[16/10] lg:aspect-[16/9]",
  },
  {
    src: "/images/students-desks-primary.jpg",
    alt: "Primary pupils seated at their desks",
    caption: "Daily Lessons",
    span: "lg:col-span-5",
    height: "aspect-[16/10] lg:aspect-[16/9]",
  },
  {
    src: "/images/students-vocational-sewing.jpg",
    alt: "Students learning to sew as a practical skill",
    caption: "Practical Learning",
    span: "lg:col-span-7",
    height: "aspect-[16/10] lg:aspect-[16/9]",
  },
  {
    src: "/images/teacher-nursery-students.jpg",
    alt: "A teacher working closely with young pupils",
    caption: "Guided Teaching",
    span: "lg:col-span-4",
    height: "aspect-[4/3]",
  },
  {
    src: "/images/students-secondary-class.jpg",
    alt: "Secondary students during a classroom lesson",
    caption: "Senior Classes",
    span: "lg:col-span-4",
    height: "aspect-[4/3]",
  },
  {
    src: "/images/students-primary-writing.jpg",
    alt: "Pupils working through written exercises",
    caption: "Written Work",
    span: "lg:col-span-4",
    height: "aspect-[4/3]",
  },
  {
    src: "/images/students-writing-primary.jpg",
    alt: "Pupils concentrating during a written lesson",
    caption: "Focus and Discipline",
    span: "lg:col-span-12",
    height: "aspect-[16/9] lg:aspect-[21/8]",
  },
];

const themes = [
  {
    num: "01",
    title: "Creative Learning",
    desc: "Students are encouraged to express themselves through art, creative projects and hands-on activities that bring learning to life.",
  },
  {
    num: "02",
    title: "Discipline and Structure",
    desc: "A structured school environment helps students develop self-discipline, time management and a respect for learning that serves them throughout their lives.",
  },
  {
    num: "03",
    title: "Community and Belonging",
    desc: "At Hephzibah, every student is known, valued and supported. We build a school community where every child feels they truly belong.",
  },
];

export default function SchoolLifePage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[520px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            School Life
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Beyond the classroom.
            <br />
            <em className="font-light text-[#D4B36A]">Beyond expectations.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            A glimpse into the rich, varied experiences that make Hephzibah
            Group of Schools a place where every child truly belongs.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[520px]">
          <Img
            src="/images/students-classroom-nursery.jpg"
            alt="Pupils of Hephzibah Group of Schools in their classroom"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* EDITORIAL GRID */}
      <section className="bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 reveal">
          {grid.map((item) => (
            <figure
              key={item.src}
              className={`m-0 flex flex-col ${item.span} ${
                item.span === "lg:col-span-12" ? "sm:col-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden group ${item.height}`}>
                <Img
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
              <figcaption className="bg-[#0C1933] px-6 py-4">
                <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* THEMES */}
      <section className="bg-[#F7F4ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[620px] mb-12 reveal">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Life at Hephzibah
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] text-[clamp(2rem,4vw,3.25rem)]">
              Learning. Growing.
              <br />
              <em className="font-light">Belonging.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 border-t border-l border-[#DDD8CB] reveal">
            {themes.map((t) => (
              <div
                key={t.num}
                className="border-r border-b border-[#DDD8CB] px-7 py-9 lg:px-9 lg:py-11 bg-white"
              >
                <div className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em] mb-5">
                  {t.num}
                </div>
                <h3 className="text-[#0C1933] font-display text-[24px] font-normal mb-3 leading-snug">
                  {t.title}
                </h3>
                <p className="text-[#6B6E75] text-[14px] leading-[1.75]">
                  {t.desc}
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
            Want to see our school?
          </h2>
          <p className="text-white/70 text-[16px] lg:text-[17px] leading-[1.75] mb-10">
            Contact us to arrange a visit and experience Hephzibah Group of
            Schools in person.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 hover:bg-white transition-colors"
            >
              Schedule a Visit
            </Link>
            <Link
              href="/gallery"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 hover:border-white hover:bg-white/5 transition-all"
            >
              View Our Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
