import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Proprietress",
  description: "Learn about Pastor Mrs. Okeregbe Okiemute Elizabeth – founder and proprietress of Hephzibah Group of Schools.",
};

export default function ProprietressPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#102248] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">Our Proprietress</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">A Vision That Continues to Inspire</h1>
          <p className="text-white/70 max-w-2xl text-lg">The story of the educator who founded Hephzibah Group of Schools in 2009.</p>
        </div>
      </section>

      {/* Profile */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-5 gap-12 items-start">
          {/* Portrait */}
          <div className="lg:col-span-2">
            <div className="relative rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/images/proprietress-portrait.jpg"
                alt="Pastor Mrs. Okeregbe Okiemute Elizabeth"
                width={600}
                height={750}
                className="w-full object-cover object-top"
              />
            </div>
            {/* Name card */}
            <div className="bg-[#102248] text-white p-6 mt-0 shadow-xl">
              <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-2">Founder & Proprietress</div>
              <h2 className="text-white font-black text-xl mb-1">Pastor Mrs. Okeregbe</h2>
              <div className="text-white font-black text-xl">Okiemute Elizabeth</div>
              <div className="mt-3 text-white/60 text-sm">Retired Permanent Secretary, PPEB<br/>Asaba, Delta State</div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">About the Founder</span>
            </div>
            <h3 className="text-[#102248] text-2xl font-black mb-6">Professional Background and Educational Legacy</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>Pastor Mrs. Okeregbe Okiemute Elizabeth is the Founder and Proprietress of Hephzibah Group of Schools. She served as a Permanent Secretary of the Post Primary Education Board (PPEB), Asaba, Delta State — a career marked by decades of professional service and deep commitment to the educational development of young people.</p>
              <p>With her extensive professional experience and passion for quality education, she established Hephzibah Group of Schools in September 2009 with a clear vision: to provide a learning environment that develops not only academic knowledge but also the moral foundation, discipline and confidence that every child needs to succeed in life.</p>
              <p>Her understanding of education at both policy and institutional levels has deeply influenced the school&apos;s approach — combining academic rigour with character development, life skills and the kind of holistic nurturing that sets Hephzibah apart.</p>
              <p>Her vision remains embodied in the school&apos;s guiding motto: Knowledge and Excellence.</p>
            </div>

            {/* Key facts */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Role", value: "Founder & Proprietress" },
                { label: "Professional Background", value: "Retired Permanent Secretary, PPEB" },
                { label: "School Established", value: "September 2009" },
                { label: "School Motto", value: "Knowledge and Excellence" },
              ].map((item) => (
                <div key={item.label} className="bg-white border border-gray-100 rounded-sm p-4">
                  <div className="text-[#C4891A] text-xs font-bold uppercase tracking-wider mb-1">{item.label}</div>
                  <div className="text-[#102248] font-semibold text-sm">{item.value}</div>
                </div>
              ))}
            </div>

            <Link href="/admissions" className="btn-gold px-6 py-3.5 rounded-sm text-sm font-bold inline-flex items-center gap-2">
              Enquire About Admission
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Speaking/Event photo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 rounded-sm overflow-hidden shadow-xl">
            <Img src="/images/proprietress-speaking.jpg" alt="Pastor Mrs. Okeregbe at a school event" fill className="object-cover object-top" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">The Vision</span>
            </div>
            <h3 className="text-[#102248] text-2xl font-black mb-5">An Education Built on Purpose</h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              Her passion for academic excellence, discipline and the holistic development of children continues to inspire the school&apos;s commitment to nurturing young minds and preparing them for a successful future.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Under her leadership, Hephzibah Group of Schools has grown into an institution where every child is encouraged to discover their abilities, develop their talents and strive for greatness — guided always by the values of knowledge, excellence and moral integrity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
