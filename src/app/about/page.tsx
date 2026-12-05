import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Hephzibah Group of Schools – our history, educational philosophy and founding vision since September 2009.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#102248] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/school-building.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">About Us</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Our Story</h1>
          <p className="text-white/70 max-w-2xl text-lg">Discover the values, history and founding vision that have shaped Hephzibah Group of Schools since 2009.</p>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">Our History</span>
            </div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Founded on a Commitment to Quality Education</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Hephzibah Group of Schools was established in September 2009 by Pastor Mrs. Okeregbe Okiemute Elizabeth — a retired Permanent Secretary of the Post Primary Education Board (PPEB), Asaba, Delta State.</p>
              <p>The school was founded out of a strong commitment to providing quality education and contributing to the academic and moral development of young people. From its inception, Hephzibah has been guided by the belief that education should go beyond classroom learning to include character formation, discipline, confidence and the development of essential life skills.</p>
              <p>Over the years, the school has continued to provide educational opportunities through its Creche, Nursery, Primary and Secondary sections, creating a learning environment where children are encouraged to discover their abilities, develop their talents and strive for excellence.</p>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl">
              <Image src="/images/teacher-nursery-students.jpg" alt="Hephzibah Group of Schools" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-[#102248] text-white p-5 rounded-sm shadow-xl">
              <div className="text-[#C4891A] text-3xl font-black">2009</div>
              <div className="text-white/70 text-xs font-semibold mt-1">Year Founded</div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">Our Philosophy</span>
              <div className="h-px w-8 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl font-black">What We Stand For</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Academic Excellence", icon: "🎓", desc: "Sound academic instruction that equips every learner with knowledge and intellectual confidence." },
              { title: "Moral Values", icon: "⚖️", desc: "Promoting good moral values and preparing learners to become responsible, productive members of society." },
              { title: "Character Formation", icon: "✨", desc: "Building character through discipline, integrity and a commitment to doing what is right." },
              { title: "Discipline", icon: "📐", desc: "A structured environment that cultivates self-discipline and accountability in every learner." },
              { title: "Talent Development", icon: "🌱", desc: "Creating space for children to discover their unique abilities and develop their individual strengths." },
              { title: "Life Skills", icon: "🏆", desc: "Preparing students for real-world success beyond the classroom through practical, essential life skills." },
            ].map((item, i) => (
              <div key={i} className="card-hover bg-[#FFFDF5] rounded-sm p-6 border border-gray-100">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-[#102248] font-bold text-base mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motto */}
      <section className="py-20 bg-[#102248]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-4">Our Motto</div>
          <h2 className="text-white text-4xl sm:text-5xl font-black mb-6">
            Knowledge and{" "}
            <span className="text-[#C4891A] font-display italic">Excellence</span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Guided by our motto, Hephzibah Group of Schools continues to pursue its vision of nurturing young minds and building a strong foundation for a brighter future.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/proprietress" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
              Meet Our Proprietress
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
            <Link href="/admissions" className="btn-outline-white px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
              Enquire About Admission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
