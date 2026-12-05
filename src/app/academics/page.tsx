import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academics",
  description: "Explore our four educational sections at Hephzibah Group of Schools: Creche, Nursery, Primary and Secondary.",
};

const sections = [
  {
    name: "Creche",
    sub: "A Gentle Beginning",
    desc: "A nurturing introduction to learning, discovery and early development. Our Creche provides a warm, safe and stimulating environment where the youngest learners begin to explore the world around them.",
    img: "/images/teacher-nursery-students.jpg",
    href: "/academics/creche",
    color: "#F97316",
    bg: "bg-orange-50",
  },
  {
    name: "Nursery",
    sub: "Where Curiosity Comes Alive",
    desc: "Encouraging young learners to explore, express themselves and develop foundational skills. Play-based learning and creative activities build confidence, language and social skills.",
    img: "/images/students-artwork-nursery.jpg",
    href: "/academics/nursery",
    color: "#16A34A",
    bg: "bg-green-50",
  },
  {
    name: "Primary",
    sub: "Building Strong Foundations",
    desc: "Developing knowledge, confidence, discipline and a lifelong love of learning. Our Primary section provides structured academic instruction alongside character development.",
    img: "/images/students-desks-primary.jpg",
    href: "/academics/primary",
    color: "#2563EB",
    bg: "bg-blue-50",
  },
  {
    name: "Secondary",
    sub: "Preparing Tomorrow's Leaders",
    desc: "Encouraging academic growth, independent thinking, responsibility and preparation for the future. Secondary students develop the knowledge, discipline and values to thrive in higher education and beyond.",
    img: "/images/students-computer-lab.jpg",
    href: "/academics/secondary",
    color: "#0D9488",
    bg: "bg-teal-50",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <section className="bg-[#102248] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">Academics</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Every Stage. Every Milestone. Every Possibility.</h1>
          <p className="text-white/70 max-w-2xl text-lg">From Creche through Secondary, Hephzibah provides quality education at every stage of a child&apos;s development.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 space-y-16">
          {sections.map((s, i) => (
            <div key={s.name} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
              <div className={`relative h-80 rounded-sm overflow-hidden shadow-xl ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <Img src={s.img} alt={s.name} fill className="object-cover" />
              </div>
              <div>
                <div className="inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-4" style={{ background: s.color + "20", color: s.color }}>
                  {s.sub}
                </div>
                <h2 className="text-[#102248] text-3xl font-black mb-4" style={{ color: s.color }}>{s.name}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
                <Link href={s.href} className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-sm text-white" style={{ background: s.color }}>
                  Learn About {s.name}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#102248]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-white text-3xl font-black mb-4">Ready to Join Our School?</h2>
          <p className="text-white/70 mb-8">Contact us to learn about admission to any of our educational sections.</p>
          <Link href="/admissions" className="btn-gold px-8 py-4 rounded-sm text-sm font-bold inline-flex items-center gap-2">
            Enquire About Admission
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
