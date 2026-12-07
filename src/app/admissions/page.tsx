import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";
import AdmissionsForm from "@/components/AdmissionsForm";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Enquire about enrolment at Hephzibah Group of Schools: Creche, Nursery, Primary and Secondary sections.",
};

const steps = [
  {
    num: "01",
    title: "Submit an Enquiry",
    desc: "Send us your details and the section you are interested in. Our admissions team will respond and answer your questions.",
  },
  {
    num: "02",
    title: "School Visit",
    desc: "We invite you to tour our facilities, meet the staff and experience the Hephzibah environment for yourself.",
  },
  {
    num: "03",
    title: "Complete Enrolment",
    desc: "Once your child is accepted, our team will guide you through registration and enrolment.",
  },
];

const sections = [
  { name: "Creche", href: "/academics/creche" },
  { name: "Nursery", href: "/academics/nursery" },
  { name: "Primary", href: "/academics/primary" },
  { name: "Secondary", href: "/academics/secondary" },
];

export default function AdmissionsPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[540px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Admissions
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Their future
            <br />
            <em className="font-light text-[#D4B36A]">begins here.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] mb-10 max-w-[460px]">
            We welcome families who share our commitment to knowledge, character
            and excellence. Here is how to enrol your child at Hephzibah.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="#enquiry"
              className="bg-[#D4B36A] text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:bg-white transition-colors"
            >
              Send an Enquiry
            </Link>
            <a
              href="tel:+2348057924775"
              className="border border-white/35 text-white text-[11px] font-bold uppercase tracking-[0.14em] px-7 py-4 hover:border-white hover:bg-white/5 transition-all"
            >
              Call Our School
            </a>
          </div>
        </div>
        <div className="relative w-full lg:w-[52%] h-[250px] sm:h-[400px] lg:h-auto lg:min-h-[540px]">
          <Img
            src="/images/students-desks-primary.jpg"
            alt="Pupils at their desks at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F7F4ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[620px] mb-12 reveal">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              How It Works
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] text-[clamp(2rem,4vw,3.25rem)]">
              The admissions process.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 border-t border-l border-[#DDD8CB] reveal">
            {steps.map((s) => (
              <div
                key={s.num}
                className="border-r border-b border-[#DDD8CB] bg-white px-7 py-9 lg:px-9 lg:py-11"
              >
                <div className="text-[#D4B36A] text-[11px] font-bold tracking-[0.16em] mb-5">
                  {s.num}
                </div>
                <h3 className="text-[#0C1933] font-display text-[24px] font-normal mb-3 leading-snug">
                  {s.title}
                </h3>
                <p className="text-[#6B6E75] text-[14px] leading-[1.75]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      <section className="bg-white px-6 sm:px-12 lg:px-16 py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto">
          <h2 className="text-[#0C1933] font-display text-[26px] lg:text-[32px] font-normal mb-8">
            Sections accepting enrolment
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E8E4DA] reveal">
            {sections.map((s) => (
              <Link
                key={s.name}
                href={s.href}
                className="group border-r border-b border-[#E8E4DA] px-7 py-8 hover:bg-[#F7F4ED] transition-colors"
              >
                <div className="text-[#0C1933] font-display text-[26px] font-normal group-hover:text-[#B08F3F] transition-colors">
                  {s.name}
                </div>
                <div className="mt-3 inline-flex items-center gap-2 text-[#8A8D94] text-[10px] font-bold uppercase tracking-[0.16em] group-hover:text-[#B08F3F] transition-colors">
                  Learn more
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="enquiry" className="bg-[#F7F4ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24 scroll-mt-24">
        <div className="max-w-[820px] mx-auto reveal">
          <div className="mb-10">
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Get in Touch
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-4 text-[clamp(2rem,4vw,3rem)]">
              Admissions enquiry.
            </h2>
            <p className="text-[#6B6E75] text-[16px] leading-[1.75] max-w-[560px]">
              Complete the form and our admissions team will be in touch. You
              are also welcome to call or email the school directly.
            </p>
          </div>
          <AdmissionsForm />
        </div>
      </section>
    </>
  );
}
