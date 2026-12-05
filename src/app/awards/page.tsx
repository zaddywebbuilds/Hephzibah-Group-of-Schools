import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description: "Hephzibah Group of Schools celebrates academic excellence, leadership and outstanding achievements through its annual award ceremony.",
};

export default function AwardsPage() {
  return (
    <>
      <section className="relative bg-[#102248] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/awards-ceremony-crowd.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">Awards & Recognition</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Celebrating Effort. Rewarding Excellence.</h1>
          <p className="text-white/70 max-w-2xl text-lg">Recognising the achievements, dedication and outstanding contributions of our students, teachers and community.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">Our Celebration of Excellence</span>
            </div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Every Achievement Deserves Recognition</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Our award ceremony is a special and deeply meaningful occasion in the Hephzibah calendar. It is a time dedicated to celebrating excellence, acknowledging hard work and honouring the outstanding achievements of our students across all sections of the school.</p>
              <p>The ceremony recognises students who have demonstrated exceptional academic performance, good conduct, leadership and unwavering commitment to their studies and to the values of Hephzibah Group of Schools.</p>
              <p>The ceremony also provides an important opportunity to appreciate the dedication of our teachers and the ongoing support of parents and guardians — whose involvement is a vital part of every child&apos;s success.</p>
              <p>Guided by our motto, Knowledge and Excellence, we continue to celebrate success and inspire every learner to reach greater heights.</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="relative h-64 rounded-sm overflow-hidden shadow-xl">
              <Image src="/images/awards-ceremony-crowd.jpg" alt="Hephzibah awards ceremony" fill className="object-cover" />
            </div>
            <div className="relative h-64 rounded-sm overflow-hidden shadow-xl">
              <Image src="/images/proprietress-speaking.jpg" alt="Proprietress at school event" fill className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#102248]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">What We Recognise</div>
            <h2 className="text-white text-3xl font-black">Areas of Excellence We Celebrate</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: "📚", title: "Academic Performance", desc: "Outstanding results and consistent dedication to academic excellence." },
              { icon: "🤝", title: "Good Conduct", desc: "Demonstrating integrity, respect and exemplary behaviour." },
              { icon: "🌟", title: "Leadership", desc: "Students who inspire, motivate and lead by example." },
              { icon: "💪", title: "Commitment", desc: "Consistent effort, perseverance and determination to succeed." },
              { icon: "🎨", title: "Creative Achievement", desc: "Excellence in arts, creativity and expression." },
              { icon: "👨‍👩‍👧", title: "Parental Support", desc: "Celebrating parents and guardians who partner with us in every child&apos;s success." },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-sm p-5">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-[#102248] text-3xl font-black mb-4">Be Part of the Hephzibah Story</h2>
          <p className="text-gray-600 mb-8">Enrol your child in a school that celebrates every achievement and inspires every learner to reach their full potential.</p>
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
