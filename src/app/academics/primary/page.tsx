import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Primary",
  description: "Hephzibah Group of Schools Primary section – building strong academic foundations with discipline and confidence.",
};

export default function PrimaryPage() {
  return (
    <>
      <section className="bg-blue-700 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/academics" className="text-white/70 text-xs font-semibold uppercase tracking-widest hover:text-white mb-4 inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            All Sections
          </Link>
          <div className="text-blue-100 text-xs font-bold tracking-widest uppercase mb-3">Primary</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Building Strong Foundations</h1>
          <p className="text-white/80 max-w-2xl text-lg">Developing knowledge, confidence, discipline and a lifelong interest in learning.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Academic Excellence with Character</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Our Primary section is where the core foundations of academic achievement are established. Children develop literacy, numeracy, critical thinking and a broad range of knowledge across key subject areas — taught in a structured and disciplined environment that sets high but achievable expectations.</p>
              <p>Alongside academic instruction, our Primary students are guided in developing self-discipline, responsibility, respect for others and the confidence to participate fully in their learning. We believe that strong character and strong academics grow together.</p>
              <p>Our teachers are committed to making learning engaging and meaningful, helping every child to develop a genuine love of knowledge that will serve them well throughout their education and beyond.</p>
            </div>
            <div className="mt-8">
              <Link href="/admissions" className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-sm text-white bg-blue-700 hover:bg-blue-800 transition-colors">
                Enquire About Primary Admission
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-48 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-desks-primary.jpg" alt="Primary students at Hephzibah" fill className="object-cover" />
            </div>
            <div className="relative h-48 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-primary-writing.jpg" alt="Primary students writing" fill className="object-cover" />
            </div>
            <div className="relative h-48 col-span-2 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-writing-primary.jpg" alt="Students at their desks" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
