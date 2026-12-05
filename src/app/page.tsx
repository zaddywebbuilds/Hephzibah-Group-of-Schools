import Image from "next/image";
import Link from "next/link";
import FAQSection from "@/components/home/FAQSection";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative bg-[#102248] min-h-[88vh] flex overflow-hidden">
        {/* Decorative olive branch */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-20 opacity-10 hidden xl:block">
          <svg viewBox="0 0 80 400" fill="#C4891A" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="40" cy="40" rx="18" ry="30" transform="rotate(-20 40 40)"/>
            <ellipse cx="35" cy="90" rx="16" ry="28" transform="rotate(15 35 90)"/>
            <ellipse cx="42" cy="140" rx="17" ry="29" transform="rotate(-25 42 140)"/>
            <ellipse cx="36" cy="190" rx="15" ry="27" transform="rotate(10 36 190)"/>
            <ellipse cx="41" cy="240" rx="16" ry="28" transform="rotate(-18 41 240)"/>
            <line x1="40" y1="10" x2="40" y2="390" stroke="#C4891A" strokeWidth="2"/>
          </svg>
        </div>

        {/* Left text panel */}
        <div className="relative z-10 flex flex-col justify-center px-6 md:px-12 xl:px-20 py-16 w-full lg:w-[55%]">
          {/* Motto label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C4891A]" />
            <span className="text-[#C4891A] text-xs font-bold tracking-[0.2em] uppercase">Knowledge and Excellence</span>
            <div className="h-px w-10 bg-[#C4891A]" />
          </div>

          <h1 className="text-white text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.1] mb-6 max-w-xl">
            Raising Learners of Knowledge, Character{" "}
            <span className="text-[#C4891A] font-display italic">and Excellence</span>
          </h1>

          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
            A well-rounded education that builds academic strength, strong moral values, discipline, confidence and the life skills children need for a brighter future.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions"
              className="btn-gold flex items-center gap-2 px-6 py-3.5 rounded-sm text-sm font-bold"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
              </svg>
              Apply for Admission
            </Link>
            <Link
              href="/about"
              className="btn-outline-white flex items-center gap-2 px-6 py-3.5 rounded-sm text-sm font-bold"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Explore Our School
            </Link>
            <Link
              href="/contact"
              className="btn-outline-white flex items-center gap-2 px-6 py-3.5 rounded-sm text-sm font-bold"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              Schedule a Visit
            </Link>
          </div>

          {/* Badge */}
          <div className="mt-10 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-[#C4891A] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-[#C4891A]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
            </div>
            <div>
              <div className="text-[#C4891A] font-bold text-sm">Nurturing Young Minds</div>
              <div className="text-white/50 text-xs">Since September 2009</div>
            </div>
          </div>
        </div>

        {/* Right image panel */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[48%]">
          <div className="relative h-full">
            <Image
              src="/images/students-classroom-nursery.jpg"
              alt="Hephzibah Group of Schools students"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Curved overlay on left edge */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to right, #102248 0%, #102248 8%, transparent 35%)",
              }}
            />
            {/* Badge overlay */}
            <div className="absolute top-8 right-8 w-28 h-28">
              <div className="relative w-full h-full">
                <div
                  className="w-full h-full rounded-full border-4 border-[#C4891A] bg-[#102248]/90 flex flex-col items-center justify-center text-center shadow-lg"
                >
                  <svg className="w-6 h-6 text-[#C4891A] mb-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                  </svg>
                  <div className="text-white text-[9px] font-bold leading-tight px-2">Nurturing<br/>Young Minds<br/>Since</div>
                  <div className="text-[#C4891A] text-lg font-black">2009</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile image */}
        <div className="absolute inset-0 lg:hidden opacity-20">
          <Image
            src="/images/students-classroom-nursery.jpg"
            alt="Hephzibah Group of Schools"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* ── HIGHLIGHTS STRIP ─────────────────────────── */}
      <section className="bg-white py-0">
        <div className="max-w-6xl mx-auto px-4">
          <div className="-mt-6 bg-white rounded-sm shadow-xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="#C4891A" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                  </svg>
                ),
                title: "Academic Excellence",
                sub: "Sound and goal-oriented instruction",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="#C4891A" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                ),
                title: "Moral & Character Development",
                sub: "Building responsible, value-driven learners",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="#C4891A" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/>
                  </svg>
                ),
                title: "Holistic Child Growth",
                sub: "Nurturing talents, confidence and essential life skills",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="#C4891A" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                  </svg>
                ),
                title: "Knowledge & Excellence",
                sub: "Our guiding motto and continuous commitment",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-6">
                <div className="shrink-0 mt-1">{item.icon}</div>
                <div>
                  <div className="font-bold text-[#102248] text-sm mb-1">{item.title}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WELCOME ──────────────────────────────────── */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-96 lg:h-[520px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/teacher-nursery-students.jpg"
                  alt="Teacher with students at Hephzibah Group of Schools"
                  fill
                  className="object-cover object-center"
                />
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#102248] rounded-sm flex flex-col items-center justify-center text-center shadow-xl">
                <div className="text-[#C4891A] text-3xl font-black">15+</div>
                <div className="text-white text-xs font-semibold leading-tight mt-1">Years of<br/>Excellence</div>
              </div>
            </div>
            <div className="lg:pl-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-[#C4891A]" />
                <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Our Story</span>
              </div>
              <h2 className="text-[#102248] text-3xl sm:text-4xl font-black leading-tight mb-6">
                More Than a School.<br />
                <span className="text-[#C4891A] font-display italic">A Foundation for Life.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Hephzibah Group of Schools was established in September 2009 by Pastor Mrs. Okeregbe Okiemute Elizabeth — a retired Permanent Secretary of the Post Primary Education Board, Asaba, Delta State.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Founded on a deep commitment to quality education, Hephzibah has always believed that learning extends far beyond the classroom — encompassing character formation, discipline, confidence and essential life skills that prepare every child for a productive future.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 btn-gold px-6 py-3.5 rounded-sm text-sm font-bold"
              >
                Discover Our Story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACADEMIC SECTIONS + PROPRIETRESS ─────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Academic Sections */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Our Educational Sections</span>
            </div>
            <h2 className="text-[#102248] text-3xl font-black mb-8">Every Stage. Every Possibility.</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  name: "Creche",
                  tagline: "A gentle beginning in a safe, nurturing environment.",
                  img: "/images/teacher-nursery-students.jpg",
                  href: "/academics/creche",
                  color: "bg-orange-50",
                  iconColor: "#F97316",
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                    </svg>
                  ),
                },
                {
                  name: "Nursery",
                  tagline: "Where curiosity comes alive through play and early learning.",
                  img: "/images/students-artwork-nursery.jpg",
                  href: "/academics/nursery",
                  color: "bg-green-50",
                  iconColor: "#16A34A",
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm7 2a1 1 0 100 2 1 1 0 000-2zM5 9h14v10H5V9zm2 2v6h2v-6H7zm4 0v6h2v-6h-2zm4 0v6h2v-6h-2z"/>
                    </svg>
                  ),
                },
                {
                  name: "Primary",
                  tagline: "Building strong foundations in knowledge and discipline.",
                  img: "/images/students-desks-primary.jpg",
                  href: "/academics/primary",
                  color: "bg-blue-50",
                  iconColor: "#2563EB",
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 2.18L18.72 9 12 12.82 5.28 9 12 5.18zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
                    </svg>
                  ),
                },
                {
                  name: "Secondary",
                  tagline: "Preparing tomorrow's leaders with knowledge, values and responsibility.",
                  img: "/images/students-computer-lab.jpg",
                  href: "/academics/secondary",
                  color: "bg-teal-50",
                  iconColor: "#0D9488",
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10zm-2-7H6v-2h12v2zm-4 4H6v-2h8v2z"/>
                    </svg>
                  ),
                },
              ].map((section) => (
                <Link
                  key={section.name}
                  href={section.href}
                  className={`card-hover ${section.color} rounded-sm overflow-hidden block group`}
                >
                  <div className="relative h-32 w-full">
                    <Image src={section.img} alt={section.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="font-black text-[#102248] text-base" style={{ color: section.iconColor }}>
                        {section.name}
                      </div>
                      <div style={{ color: section.iconColor }}>{section.icon}</div>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed mb-3">{section.tagline}</p>
                    <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: section.iconColor }}>
                      Learn More
                      <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Proprietress Teaser */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Meet Our Proprietress</span>
            </div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">
              A Vision That Continues to{" "}
              <span className="text-[#C4891A] font-display italic">Inspire</span>
            </h2>
            <div className="relative rounded-sm overflow-hidden mb-6 shadow-lg">
              <div className="relative h-72">
                <Image
                  src="/images/proprietress-portrait.jpg"
                  alt="Pastor Mrs. Okeregbe Okiemute Elizabeth – Founder, Hephzibah Group of Schools"
                  fill
                  className="object-cover object-top"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#102248]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white font-bold text-sm">Pastor Mrs. Okeregbe Okiemute Elizabeth</div>
                  <div className="text-[#C4891A] text-xs">Founder & Proprietress</div>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Pastor Mrs. Okeregbe Okiemute Elizabeth, a retired Permanent Secretary of PPEB, Asaba, Delta State, founded Hephzibah Group of Schools in September 2009 with a vision of quality education and strong moral values.
            </p>
            <Link
              href="/proprietress"
              className="inline-flex items-center gap-2 btn-gold px-6 py-3.5 rounded-sm text-sm font-bold"
            >
              Read Her Story
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY HEPHZIBAH ────────────────────────────── */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-10 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Why Choose Us</span>
              <div className="h-px w-10 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl sm:text-4xl font-black">An Education That Goes Beyond the Classroom.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎓",
                title: "Academic Excellence",
                desc: "Sound, goal-oriented academic instruction that equips every learner with knowledge and intellectual confidence.",
              },
              {
                icon: "⚖️",
                title: "Character & Moral Development",
                desc: "Instilling integrity, discipline and responsible values that guide students throughout their lives.",
              },
              {
                icon: "📐",
                title: "Discipline & Responsibility",
                desc: "A structured environment that cultivates self-discipline, accountability and a commitment to doing what is right.",
              },
              {
                icon: "✨",
                title: "Confidence & Creativity",
                desc: "Encouraging every child to express themselves, think creatively and believe in their own abilities.",
              },
              {
                icon: "🌱",
                title: "Talent Discovery",
                desc: "Helping each learner identify and develop their unique strengths, gifts and potential.",
              },
              {
                icon: "🏆",
                title: "Essential Life Skills",
                desc: "Preparing students for real-world success through practical skills, teamwork and adaptability.",
              },
            ].map((item, i) => (
              <div key={i} className="card-hover bg-white rounded-sm p-6 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-[#102248] font-bold text-base mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHOOL LIFE ──────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-px w-8 bg-[#C4891A]" />
                <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">School Life</span>
              </div>
              <h2 className="text-[#102248] text-3xl font-black">Learning. Growing. Belonging.</h2>
            </div>
            <Link href="/school-life" className="inline-flex items-center gap-2 text-[#C4891A] text-sm font-bold hover:gap-3 transition-all shrink-0">
              Explore School Life
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="relative rounded-sm overflow-hidden h-56 md:row-span-2 md:h-auto card-hover">
              <Image src="/images/students-desks-primary.jpg" alt="Primary students at their desks" fill className="object-cover" />
            </div>
            <div className="relative rounded-sm overflow-hidden h-56 card-hover">
              <Image src="/images/students-artwork-nursery.jpg" alt="Students with their artwork" fill className="object-cover" />
            </div>
            <div className="relative rounded-sm overflow-hidden h-56 card-hover">
              <Image src="/images/students-computer-lab.jpg" alt="Students in the computer lab" fill className="object-cover" />
            </div>
            <div className="relative rounded-sm overflow-hidden h-56 card-hover">
              <Image src="/images/students-vocational-sewing.jpg" alt="Students learning vocational skills" fill className="object-cover" />
            </div>
            <div className="relative rounded-sm overflow-hidden h-56 card-hover">
              <Image src="/images/students-secondary-class.jpg" alt="Secondary students in class" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── AWARDS ───────────────────────────────────── */}
      <section className="py-20 bg-[#102248]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#C4891A]" />
                <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Awards & Recognition</span>
              </div>
              <h2 className="text-white text-3xl sm:text-4xl font-black mb-6">
                Celebrating Effort.<br />
                <span className="text-[#C4891A] font-display italic">Rewarding Excellence.</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-5">
                Our award ceremony is a special occasion dedicated to celebrating excellence, hard work and outstanding achievements. We recognise students who have demonstrated exceptional academic performance, good conduct, leadership and commitment.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                At Hephzibah, we believe every achievement deserves recognition and every effort should be encouraged. The ceremony inspires every learner to reach greater heights while expressing gratitude to our dedicated teachers and supportive parents.
              </p>
              <Link
                href="/awards"
                className="inline-flex items-center gap-2 btn-gold px-6 py-3.5 rounded-sm text-sm font-bold"
              >
                Explore Our Celebrations
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-56 rounded-sm overflow-hidden card-hover">
                <Image src="/images/awards-ceremony-crowd.jpg" alt="Hephzibah awards ceremony" fill className="object-cover" />
              </div>
              <div className="relative h-56 rounded-sm overflow-hidden card-hover">
                <Image src="/images/proprietress-speaking.jpg" alt="School event" fill className="object-cover" />
              </div>
              <div className="relative h-56 col-span-2 rounded-sm overflow-hidden card-hover">
                <Image src="/images/students-classroom-nursery.jpg" alt="Students at Hephzibah" fill className="object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102248]/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="text-[#C4891A] text-xs font-bold uppercase tracking-wider">Knowledge and Excellence</div>
                  <div className="text-white text-sm font-semibold">Inspiring every learner to reach greater heights</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES STATEMENT ─────────────────────────── */}
      <section className="py-24 bg-[#C4891A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="text-white/70 text-xs font-bold tracking-[0.2em] uppercase mb-6">Our Guiding Philosophy</div>
          <h2 className="text-white text-4xl sm:text-5xl font-black leading-tight mb-6">
            Knowledge Today.<br />
            <span className="font-display italic">Excellence for Tomorrow.</span>
          </h2>
          <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Guided by our motto, Hephzibah Group of Schools continues to nurture young minds, build strong foundations and prepare every learner to become a responsible, confident and productive member of society.
          </p>
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 bg-white text-[#C4891A] font-bold px-8 py-4 rounded-sm text-sm hover:bg-white/90 transition-colors shadow-lg"
          >
            Begin Your Admission Enquiry
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ──────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-px w-8 bg-[#C4891A]" />
                <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Our Gallery</span>
              </div>
              <h2 className="text-[#102248] text-3xl font-black">A Glimpse Into the Hephzibah Experience.</h2>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 text-[#C4891A] text-sm font-bold hover:gap-3 transition-all shrink-0">
              View Full Gallery
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>
          <GalleryPreview />
        </div>
      </section>

      {/* ── ADMISSIONS ───────────────────────────────── */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#C4891A]" />
                <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Admissions</span>
              </div>
              <h2 className="text-[#102248] text-3xl sm:text-4xl font-black mb-5">
                Your Child&apos;s Bright Future<br />
                <span className="text-[#C4891A] font-display italic">Begins Here.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Give your child the opportunity to grow academically, develop strong character and discover their potential at Hephzibah Group of Schools. Our admission process is straightforward and our team is ready to guide you at every step.
              </p>
              <div className="space-y-5 mb-8">
                {[
                  { step: "01", title: "Contact Our School", desc: "Reach out by phone, email or WhatsApp to express your interest and ask any initial questions." },
                  { step: "02", title: "Learn About the Right Section", desc: "Discuss your child's age and needs with our team to identify the most appropriate educational section." },
                  { step: "03", title: "Complete the Admission Process", desc: "Our team will guide you through the remaining steps and welcome your child to the Hephzibah family." },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#102248] text-[#C4891A] font-black text-sm flex items-center justify-center shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-bold text-[#102248] text-sm mb-1">{item.title}</div>
                      <div className="text-gray-500 text-sm leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/admissions" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
                  Enquire About Admission
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </Link>
                <a href="tel:+2348057924775" className="btn-outline-white !border-[#102248] !text-[#102248] hover:!bg-[#102248] hover:!text-white px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  Call the School
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-96 lg:h-[480px] rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src="/images/school-building.jpg"
                  alt="Hephzibah Group of Schools building"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102248]/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-[#C4891A] text-xs font-bold uppercase tracking-wider mb-1">Established 2009</div>
                  <div className="text-white font-black text-xl">Hephzibah Group<br />of Schools</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-[0.15em] uppercase">Common Questions</span>
              <div className="h-px w-8 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl font-black">Frequently Asked Questions</h2>
          </div>
          <FAQSection />
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────── */}
      <section className="relative py-28 bg-[#102248] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/students-writing-primary.jpg"
            alt="Students at Hephzibah"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="text-[#C4891A] text-xs font-bold tracking-[0.2em] uppercase mb-4">Begin the Journey</div>
          <h2 className="text-white text-4xl sm:text-5xl font-black mb-6">
            Great Futures Begin With<br />
            <span className="text-[#C4891A] font-display italic">the Right Foundation.</span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Join the Hephzibah family and give your child the academic excellence, strong values and life skills they need to thrive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold px-8 py-4 rounded-sm text-sm font-bold inline-flex items-center gap-2 shadow-lg">
              Start Your Admission Enquiry
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
            <Link href="/contact" className="btn-outline-white px-8 py-4 rounded-sm text-sm font-bold inline-flex items-center gap-2">
              Contact Our School
            </Link>
          </div>
        </div>
      </section>

      {/* Back to top / mobile spacing */}
      <div className="h-16 md:h-0" />
    </>
  );
}
