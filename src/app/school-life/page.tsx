import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Life",
  description: "Explore school life at Hephzibah Group of Schools – learning, creativity, activities and community.",
};

const photos = [
  { src: "/images/students-classroom-nursery.jpg", alt: "Students in the classroom", span: "col-span-2 row-span-2" },
  { src: "/images/students-artwork-nursery.jpg", alt: "Students with their artwork" },
  { src: "/images/students-computer-lab.jpg", alt: "Students in the computer lab" },
  { src: "/images/students-desks-primary.jpg", alt: "Primary students at their desks" },
  { src: "/images/students-vocational-sewing.jpg", alt: "Students learning vocational skills" },
  { src: "/images/teacher-nursery-students.jpg", alt: "Teacher with students" },
  { src: "/images/students-secondary-class.jpg", alt: "Secondary students" },
  { src: "/images/students-primary-writing.jpg", alt: "Students writing" },
];

export default function SchoolLifePage() {
  return (
    <>
      <section className="bg-[#102248] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">School Life</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Learning. Growing. Belonging.</h1>
          <p className="text-white/70 max-w-2xl text-lg">A glimpse into the rich, vibrant experiences that make Hephzibah Group of Schools a place where every child truly belongs.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-56">
            {photos.map((photo, i) => (
              <div key={i} className={`relative rounded-sm overflow-hidden card-hover ${i === 0 ? "col-span-2 row-span-2 h-auto min-h-72" : "h-56"}`}>
                <Img src={photo.src} alt={photo.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">Life at Hephzibah</span>
              <div className="h-px w-8 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl font-black">Beyond the Classroom</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Creative Learning", desc: "Students are encouraged to express themselves through art, creative projects and hands-on activities that bring learning to life." },
              { title: "Discipline and Structure", desc: "A structured school environment helps students develop self-discipline, time management and a respect for learning that serves them throughout their lives." },
              { title: "Community and Belonging", desc: "At Hephzibah, every student is known, valued and supported. We build a school community where every child feels they truly belong." },
            ].map((item, i) => (
              <div key={i} className="card-hover bg-white rounded-sm p-6 border border-gray-100 shadow-sm">
                <h3 className="text-[#102248] font-bold text-base mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#102248]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-white text-3xl font-black mb-4">Want to See Our School?</h2>
          <p className="text-white/70 mb-8">Contact us to arrange a visit and experience Hephzibah Group of Schools in person.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
              Schedule a Visit
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
            <Link href="/gallery" className="btn-outline-white px-6 py-3.5 rounded-sm text-sm font-bold">
              View Our Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
