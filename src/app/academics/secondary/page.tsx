import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Secondary",
  description: "Hephzibah Group of Schools Secondary section – preparing tomorrow's leaders with knowledge, values and responsibility.",
};

export default function SecondaryPage() {
  return (
    <>
      <section className="bg-teal-700 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/academics" className="text-white/70 text-xs font-semibold uppercase tracking-widest hover:text-white mb-4 inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            All Sections
          </Link>
          <div className="text-teal-100 text-xs font-bold tracking-widest uppercase mb-3">Secondary</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Preparing Tomorrow&apos;s Leaders</h1>
          <p className="text-white/80 max-w-2xl text-lg">Encouraging academic growth, independent thinking, responsibility and preparation for the future.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-48 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-computer-lab.jpg" alt="Secondary students in computer lab" fill className="object-cover" />
            </div>
            <div className="relative h-48 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-secondary-class.jpg" alt="Secondary students in class" fill className="object-cover" />
            </div>
            <div className="relative h-48 col-span-2 rounded-sm overflow-hidden shadow-lg">
              <Image src="/images/students-vocational-sewing.jpg" alt="Students learning vocational skills" fill className="object-cover" />
            </div>
          </div>
          <div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Academic Growth and Independent Thinking</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Our Secondary section builds on the foundations established in Primary, developing students into confident, independent and academically strong young people who are well-prepared for higher education and the challenges of adult life.</p>
              <p>Students are encouraged to think critically, engage deeply with their subjects and take personal responsibility for their academic progress. Alongside core academic subjects, they develop practical skills, leadership qualities and the kind of moral strength that defines Hephzibah graduates.</p>
              <p>Technology, vocational skills and life preparation are integrated into our approach, ensuring that Secondary students leave Hephzibah equipped with both knowledge and practical capability.</p>
            </div>
            <div className="mt-8">
              <Link href="/admissions" className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-sm text-white bg-teal-700 hover:bg-teal-800 transition-colors">
                Enquire About Secondary Admission
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
