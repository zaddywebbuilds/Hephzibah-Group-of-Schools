import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nursery",
  description: "Hephzibah Group of Schools Nursery section – where curiosity comes alive through play and early learning.",
};

export default function NurseryPage() {
  return (
    <>
      <section className="bg-green-600 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/academics" className="text-white/70 text-xs font-semibold uppercase tracking-widest hover:text-white mb-4 inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            All Sections
          </Link>
          <div className="text-green-100 text-xs font-bold tracking-widest uppercase mb-3">Nursery</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Where Curiosity Comes Alive</h1>
          <p className="text-white/80 max-w-2xl text-lg">Encouraging young learners to explore, express themselves and develop foundational skills through play and creativity.</p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-sm overflow-hidden shadow-xl">
            <Img src="/images/students-artwork-nursery.jpg" alt="Nursery students at Hephzibah" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-[#102248] text-3xl font-black mb-6">Building Foundations Through Play and Discovery</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Our Nursery section is a vibrant and creative environment where young learners are encouraged to explore, ask questions and discover the world at their own pace. We believe that the early years are a critical time for cognitive, social and emotional development.</p>
              <p>Through guided play, creative activities, storytelling and structured learning, children in our Nursery develop language skills, numeracy awareness, social confidence and the foundational abilities they will build on through their entire educational journey.</p>
              <p>Our teachers create a classroom environment that is engaging, colourful and stimulating — one where every child feels valued, capable and excited to learn.</p>
            </div>
            <div className="mt-8">
              <Link href="/admissions" className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-sm text-white bg-green-600 hover:bg-green-700 transition-colors">
                Enquire About Nursery Admission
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
