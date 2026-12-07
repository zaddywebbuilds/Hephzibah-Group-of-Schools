import Img from "@/components/Img";
import Link from "next/link";
import FAQSection from "@/components/home/FAQSection";
import Reveal from "@/components/Reveal";

const programmes = [
  {
    num: "01",
    label: "Early Childhood",
    name: "Creche",
    desc: "A gentle beginning.",
    href: "/academics/creche",
    img: "/images/teacher-nursery-students.jpg",
    alt: "A teacher guiding young children at Hephzibah Group of Schools",
  },
  {
    num: "02",
    label: "Discovery",
    name: "Nursery",
    desc: "Where curiosity comes alive.",
    href: "/academics/nursery",
    img: "/images/students-artwork-nursery.jpg",
    alt: "Nursery pupils with their artwork at Hephzibah Group of Schools",
  },
  {
    num: "03",
    label: "Foundation",
    name: "Primary",
    desc: "Building a foundation for life.",
    href: "/academics/primary",
    img: "/images/students-desks-primary.jpg",
    alt: "Primary pupils at their desks at Hephzibah Group of Schools",
  },
  {
    num: "04",
    label: "Preparation",
    name: "Secondary",
    desc: "Preparing tomorrow's leaders.",
    href: "/academics/secondary",
    img: "/images/students-secondary-class.jpg",
    alt: "Secondary students in class at Hephzibah Group of Schools",
  },
];

const schoolLife = [
  {
    img: "/images/students-computer-lab.jpg",
    alt: "Students working in the computer laboratory",
    caption: "Digital Skills",
  },
  {
    img: "/images/students-writing-primary.jpg",
    alt: "Pupils writing during a lesson",
    caption: "Academic Focus",
  },
  {
    img: "/images/students-primary-writing.jpg",
    alt: "Pupils at work in a classroom lesson",
    caption: "Classroom Life",
  },
  {
    img: "/images/students-vocational-sewing.jpg",
    alt: "Students learning sewing as a practical skill",
    caption: "Practical Skills",
  },
];

const pillars = [
  { title: "Academic Excellence", sub: "Sound, goal-oriented instruction" },
  { title: "Character Development", sub: "Responsible, values-driven growth" },
  { title: "Holistic Growth", sub: "Talents, confidence and life skills" },
  { title: "Established 2009", sub: "Guided by Knowledge and Excellence" },
];

export default function HomePage() {
  return (
    <>
      {/* ───────────────── HERO ───────────────── */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[46%] flex flex-col justify-center px-6 sm:px-12 lg:px-14 xl:px-20 py-16 lg:py-24 min-h-[460px] lg:min-h-[660px]">
          <p className="text-[#D4B36A] text-[10px] sm:text-[11px] font-bold tracking-[0.24em] uppercase mb-7">
            Nurturing Young Minds Since 2009
          </p>
          <h1 className="text-white font-display font-normal leading-[0.98] mb-7 text-[clamp(2.75rem,7vw,5.25rem)]">
            Knowledge today.
            <br />
            <em className="text-[#D4B36A] font-light">Excellence tomorrow.</em>
          </h1>
          <p className="text-white/65 text-[16px] sm:text-base lg:text-[17px] leading-relaxed mb-10 max-w-[440px]">
            An education that builds brilliant minds, strong character and the
            confidence to shape a brighter future.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/admissions"
              className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:bg-white transition-colors duration-200"
            >
              Explore Admissions
            </Link>
            <Link
              href="/about"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:border-white hover:bg-white/5 transition-all duration-200"
            >
              Discover Our School
            </Link>
          </div>
        </div>
        <div className="relative w-full lg:w-[54%] h-[340px] sm:h-[440px] lg:h-auto lg:min-h-[660px]">
          <Img
            src="/images/students-classroom-nursery.jpg"
            alt="Pupils of Hephzibah Group of Schools in their classroom"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* ───────────────── PILLARS STRIP ───────────────── */}
      <section className="bg-[#0C1933] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`px-6 sm:px-8 py-7 lg:py-9 ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}
            >
              <div className="text-[#D4B36A] text-[10px] font-bold tracking-[0.2em] mb-2.5">
                0{i + 1}
              </div>
              <h3 className="text-white font-display text-[19px] sm:text-[21px] font-normal mb-1.5 leading-snug">
                {p.title}
              </h3>
              <p className="text-white/45 text-[12px] leading-relaxed">{p.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────── OUR STORY ───────────────── */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="w-full lg:w-[52%] px-6 sm:px-12 lg:px-16 xl:px-24 py-16 lg:py-28 flex flex-col justify-center">
          <Reveal>
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Our Story
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-7 text-[clamp(2.1rem,4.4vw,3.5rem)]">
            More than a school.
            <br />
            <em className="font-light">A foundation for life.</em>
          </h2>
          <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.75] mb-5 max-w-[520px]">
            Hephzibah Group of Schools was established in September 2009 with a
            clear conviction: that a child&apos;s education should build the mind
            and the character together.
          </p>
          <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.75] mb-9 max-w-[520px]">
            From our earliest classes to our senior years, we combine sound
            academic instruction with discipline, moral grounding, confidence and
            the practical life skills that carry a child well beyond the
            classroom.
          </p>
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#0C1933]/30 pb-2 hover:border-[#B08F3F] hover:text-[#B08F3F] transition-colors"
          >
            Discover Our Story
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          </Reveal>
        </div>
        <div className="relative w-full lg:w-[48%] h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[620px]">
          <Img
            src="/images/school-building.jpg"
            alt="The Hephzibah Group of Schools campus"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* ───────────────── ACADEMICS ───────────────── */}
      <section className="bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-12 lg:px-16 pt-16 lg:pt-24 pb-12 lg:pb-16">
          <Reveal><div className="max-w-[640px]">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              The Hephzibah Journey
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-5 text-[clamp(2.1rem,4.4vw,3.5rem)]">
              Growing with your child.
            </h2>
            <p className="text-[#6B6E75] text-[16px] lg:text-[17px] leading-relaxed">
              From their first steps to their next great chapter.
            </p>
          </div></Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E8E4DA]">
          {programmes.map((p, i) => (
            <Link
              key={p.name}
              href={p.href}
              className={`group flex flex-col border-b lg:border-b-0 border-[#E8E4DA] ${
                i < 3 ? "lg:border-r lg:border-[#E8E4DA]" : ""
              } ${i % 2 === 0 ? "sm:border-r sm:border-[#E8E4DA]" : ""}`}
            >
              <div className="relative h-[280px] sm:h-[300px] lg:h-[330px] overflow-hidden">
                <Img
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="px-7 lg:px-8 py-8 lg:py-9 flex-1 flex flex-col">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em]">
                    {p.num}
                  </span>
                  <span className="text-[#9BA0A8] text-[10px] font-semibold tracking-[0.18em] uppercase">
                    {p.label}
                  </span>
                </div>
                <h3 className="text-[#0C1933] font-display text-[28px] lg:text-[30px] font-normal mb-2.5 leading-none">
                  {p.name}
                </h3>
                <p className="text-[#6B6E75] text-[14px] leading-relaxed mb-7 flex-1">
                  {p.desc}
                </p>
                <span className="inline-flex items-center gap-2.5 text-[#0C1933] text-[10px] font-bold uppercase tracking-[0.16em] group-hover:text-[#B08F3F] transition-colors">
                  Explore {p.name}
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────────── SCHOOL LIFE ───────────────── */}
      <section className="bg-[#0C1933] grid lg:grid-cols-2">
        <div className="px-6 sm:px-12 lg:px-16 xl:px-24 py-16 lg:py-24 flex flex-col justify-center">
          <Reveal>
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            School Life
          </p>
          <h2 className="text-white font-display font-normal leading-[1.02] mb-7 text-[clamp(2.1rem,4.4vw,3.5rem)]">
            Beyond the classroom.
            <br />
            <em className="font-light text-[#D4B36A]">Beyond expectations.</em>
          </h2>
          <p className="text-white/60 text-[16px] lg:text-[17px] leading-[1.75] mb-5 max-w-[480px]">
            A Hephzibah education reaches past textbooks. Our pupils learn
            digitally, create freely, work with their hands and grow in
            confidence through everything they take on.
          </p>
          <p className="text-white/45 text-[14px] leading-[1.75] mb-9 max-w-[480px]">
            Practical skills, computer literacy, creative expression and genuine
            classroom engagement shape young people who are ready for whatever
            comes next.
          </p>
          <Link
            href="/school-life"
            className="group inline-flex items-center gap-3 text-[#D4B36A] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#D4B36A]/35 pb-2 hover:border-[#D4B36A] transition-colors"
          >
            Explore School Life
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2">
          {schoolLife.map((item) => (
            <figure key={item.img} className="flex flex-col m-0">
              <div className="relative aspect-square overflow-hidden group">
                <Img
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <figcaption className="bg-[#16294a] px-5 py-4">
                <span className="text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ───────────────── PROPRIETRESS ───────────────── */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="relative w-full lg:w-[42%] h-[400px] sm:h-[520px] lg:h-auto lg:min-h-[640px]">
          <Img
            src="/images/proprietress-portrait.jpg"
            alt="Pastor Mrs. Okeregbe Okiemute Elizabeth, Proprietress of Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-top"
          />
        </div>
        <div className="w-full lg:w-[58%] px-6 sm:px-12 lg:px-16 xl:px-24 py-16 lg:py-24 flex flex-col justify-center">
          <Reveal>
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Meet Our Proprietress
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-7 text-[clamp(2.1rem,4.4vw,3.5rem)]">
            A vision that continues
            <br />
            <em className="font-light">to inspire.</em>
          </h2>
          <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.75] mb-5 max-w-[540px]">
            Pastor Mrs. Okeregbe Okiemute Elizabeth, a retired Permanent
            Secretary of the Post Primary Education Board, Asaba, Delta State,
            founded Hephzibah Group of Schools in September 2009.
          </p>
          <p className="text-[#44474D] text-[16px] leading-[1.75] mb-9 max-w-[540px]">
            She brought with her a career spent inside Nigerian education and a
            conviction that a school should form character as deliberately as it
            teaches lessons. That founding vision still shapes every classroom
            at Hephzibah today.
          </p>
          <div className="border-l-2 border-[#D4B36A] pl-6 mb-9">
            <p className="text-[#0C1933] font-display text-[20px] lg:text-[22px] font-normal leading-snug mb-1.5">
              Pastor Mrs. Okeregbe Okiemute Elizabeth
            </p>
            <p className="text-[#8A8D94] text-[12px] font-medium tracking-wide uppercase">
              Founder &amp; Proprietress
            </p>
          </div>
          <Link
            href="/proprietress"
            className="group inline-flex items-center gap-3 text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#0C1933]/30 pb-2 hover:border-[#B08F3F] hover:text-[#B08F3F] transition-colors"
          >
            Read Her Story
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── AWARDS ───────────────── */}
      <section className="flex flex-col lg:flex-row bg-[#0C1933]">
        <div className="w-full lg:w-[46%] px-6 sm:px-12 lg:px-16 xl:px-24 py-16 lg:py-24 flex flex-col justify-center order-2 lg:order-1">
          <Reveal>
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            Awards &amp; Recognition
          </p>
          <h2 className="text-white font-display font-normal leading-[1.02] mb-7 text-[clamp(2.1rem,4.4vw,3.5rem)]">
            Every achievement
            <br />
            <em className="font-light text-[#D4B36A]">deserves its moment.</em>
          </h2>
          <p className="text-white/60 text-[16px] lg:text-[17px] leading-[1.75] mb-9 max-w-[480px]">
            Hephzibah sets aside time to honour what our pupils give: academic
            performance, good conduct, leadership, commitment and sheer effort.
            Recognition given sincerely is one of the surest ways to raise
            confident young people.
          </p>
          <Link
            href="/awards"
            className="group inline-flex items-center gap-3 text-[#D4B36A] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#D4B36A]/35 pb-2 hover:border-[#D4B36A] transition-colors"
          >
            See Our Awards
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          </Reveal>
        </div>
        <div className="relative w-full lg:w-[54%] h-[340px] sm:h-[440px] lg:h-auto lg:min-h-[560px] order-1 lg:order-2">
          <Img
            src="/images/awards-ceremony-crowd.jpg"
            alt="Pupils and families gathered at a Hephzibah awards ceremony"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* ───────────────── FAQ ───────────────── */}
      <FAQSection />

      {/* ───────────────── ADMISSIONS CTA ───────────────── */}
      <section className="bg-[#174C40] px-6 sm:px-12 py-20 lg:py-28">
        <Reveal><div className="max-w-[760px] mx-auto text-center">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Begin Their Journey
          </p>
          <h2 className="text-white font-display font-normal leading-[1.02] mb-7 text-[clamp(2.25rem,5vw,3.75rem)]">
            Their future begins here.
          </h2>
          <p className="text-white/70 text-[16px] lg:text-[17px] leading-[1.75] mb-11 max-w-[560px] mx-auto">
            Discover an educational environment that values knowledge, character
            and excellence at every stage of your child&apos;s development.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              href="/admissions"
              className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 hover:bg-white transition-colors duration-200"
            >
              Enquire About Admission
            </Link>
            <Link
              href="/admissions#enquiry"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 hover:border-white hover:bg-white/5 transition-all duration-200"
            >
              Request a School Visit
            </Link>
            <a
              href="tel:+2348057924775"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 hover:border-white hover:bg-white/5 transition-all duration-200"
            >
              Call Our School
            </a>
          </div>
        </div></Reveal>
      </section>
    </>
  );
}
