import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";
import AdmissionsForm from "@/components/AdmissionsForm";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Enquire about enrolment at Hephzibah Group of Schools – Creche, Nursery, Primary and Secondary sections.",
};

const steps = [
  {
    num: "01",
    title: "Submit an Enquiry",
    desc: "Complete our enquiry form below with your child's details and section of interest. We will get back to you promptly.",
  },
  {
    num: "02",
    title: "School Visit",
    desc: "We invite you to tour our facilities, meet the staff and experience the Hephzibah environment for yourself.",
  },
  {
    num: "03",
    title: "Complete Enrolment",
    desc: "Once your child is accepted, you will be guided through the registration and enrolment process by our admin team.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <section className="relative bg-[#102248] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Img src="/images/students-desks-primary.jpg" alt="" fill className="object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">Admissions</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">Begin Your Child&apos;s Journey</h1>
          <p className="text-white/70 max-w-2xl text-lg">We welcome families who share our commitment to knowledge, character and excellence. Find out how to enrol your child at Hephzibah Group of Schools.</p>
        </div>
      </section>

      {/* Process steps */}
      <section className="py-20 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">How It Works</span>
              <div className="h-px w-8 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl font-black">The Admissions Process</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="bg-white rounded-sm border border-gray-100 shadow-sm p-7 relative overflow-hidden">
                <div className="text-7xl font-black text-gray-50 absolute -top-2 -right-2 leading-none select-none">{step.num}</div>
                <div className="relative">
                  <div className="text-[#C4891A] font-black text-lg mb-2">{step.num}</div>
                  <h3 className="text-[#102248] font-bold text-base mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sections available */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-[#102248] text-2xl font-black">Sections Accepting Enrolment</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Creche", age: "3 months – 1 year", href: "/academics/creche", color: "orange" },
              { name: "Nursery", age: "2 – 5 years", href: "/academics/nursery", color: "green" },
              { name: "Primary", age: "6 – 12 years", href: "/academics/primary", color: "blue" },
              { name: "Secondary", age: "13 – 18 years", href: "/academics/secondary", color: "teal" },
            ].map((s) => (
              <Link
                key={s.name}
                href={s.href}
                className="block border border-gray-100 rounded-sm p-5 hover:border-[#C4891A] hover:shadow-md transition-all group text-center"
              >
                <div className="text-[#102248] font-black text-base group-hover:text-[#C4891A] transition-colors">{s.name}</div>
                <div className="text-gray-400 text-xs mt-1">{s.age}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="py-20 bg-[#FFFDF5]" id="enquiry">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C4891A]" />
              <span className="text-[#C4891A] text-xs font-bold tracking-widest uppercase">Get in Touch</span>
              <div className="h-px w-8 bg-[#C4891A]" />
            </div>
            <h2 className="text-[#102248] text-3xl font-black mb-2">Admissions Enquiry</h2>
            <p className="text-gray-500 text-sm">Complete the form and our admissions team will contact you shortly.</p>
          </div>
          <AdmissionsForm />
        </div>
      </section>
    </>
  );
}
