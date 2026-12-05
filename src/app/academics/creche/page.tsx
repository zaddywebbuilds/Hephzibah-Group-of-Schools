import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Creche",
  description: "Hephzibah Group of Schools Creche section – a nurturing introduction to learning and early development.",
};

export default function CrechePage() {
  return (
    <>
      <section className="bg-orange-500 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/academics" className="text-white/70 text-xs font-semibold uppercase tracking-widest hover:text-white mb-4 inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            All Sections
          </Link>
          <div className="text-orange-100 text-xs font-bold tracking-widest uppercase mb-3">Creche</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">A Gentle Beginning</h1>
          <p className="text-white/80 max-w-2xl text-lg">A nurturing introduction to learning, discovery and early development for our youngest learners.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Safe, Warm and Stimulating</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Our Creche provides the warmest, most nurturing start to a child&apos;s educational journey. We understand that this is a special and significant transition — both for children and for parents — and we approach it with care, patience and dedication.</p>
              <p>In our Creche, learning happens through exploration, play and gentle guidance. Children are supported in developing their early senses, social awareness, communication skills and confidence in a safe and welcoming environment.</p>
              <p>Every child is treated as an individual, with our team attentive to their unique pace of development, their needs and their personality. We work in close partnership with parents to ensure each child settles in well and flourishes from the very beginning.</p>
            </div>
            <div className="mt-8">
              <Link href="/admissions" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
                Enquire About Creche Admission
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>
          <div className="relative h-96 rounded-sm overflow-hidden shadow-xl">
            <Img src="/images/teacher-nursery-students.jpg" alt="Creche students at Hephzibah Group of Schools" fill className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
