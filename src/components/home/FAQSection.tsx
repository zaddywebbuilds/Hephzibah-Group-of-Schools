"use client";
import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "What educational sections does Hephzibah offer?",
    a: "We provide education from Creche through to Secondary level, across four sections: Creche, Nursery, Primary and Secondary. Each is shaped around the developmental and academic needs of children at that stage of their growth.",
  },
  {
    q: "When was Hephzibah Group of Schools established?",
    a: "Hephzibah Group of Schools was established in September 2009 by Pastor Mrs. Okeregbe Okiemute Elizabeth, a retired Permanent Secretary of the Post Primary Education Board, Asaba, Delta State.",
  },
  {
    q: "How can I enquire about admission?",
    a: "Call us on +234 805 792 4775, email okeregbeokiemute@gmail.com or elokes2000@yahoo.com, or send your enquiry through the form on our Admissions page. Our team will guide you through the process and answer any questions.",
  },
  {
    q: "Can I arrange a visit to the school?",
    a: "We welcome visits from prospective parents and guardians. Contact us by phone or email to arrange a time. Meeting our staff and seeing the school environment in person is the best first step.",
  },
  {
    q: "How does the school approach character development?",
    a: "We combine sound academic instruction with character formation, discipline, confidence-building and essential life skills, guided by our motto: Knowledge and Excellence. Character is taught as deliberately as any subject on the timetable.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#F7F4ED] grid lg:grid-cols-[0.8fr_1.2fr]">
      <div className="px-7 sm:px-12 lg:px-16 xl:px-24 pt-16 lg:pt-24 pb-6 lg:pb-24 flex flex-col justify-center">
        <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
          Common Questions
        </p>
        <h2 className="text-[#0C1933] font-display font-normal leading-[1.02] mb-7 text-[clamp(2.1rem,4.4vw,3.25rem)]">
          Everything you
          <br />
          <em className="font-light">need to know.</em>
        </h2>
        <p className="text-[#6B6E75] text-[15px] leading-[1.75] mb-8 max-w-[380px]">
          Still have a question that isn&apos;t answered here? We would be glad
          to hear from you directly.
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-3 text-[#0C1933] text-[11px] font-bold uppercase tracking-[0.14em] w-fit border-b border-[#0C1933]/30 pb-2 hover:border-[#B08F3F] hover:text-[#B08F3F] transition-colors"
        >
          Contact Us
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      <div className="px-7 sm:px-12 lg:px-16 xl:pr-24 xl:pl-0 pb-16 lg:py-24 flex flex-col justify-center">
        <div className="border-t border-[#DDD8CB]">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#DDD8CB]">
              <button
                className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-[#0C1933] font-display text-[19px] lg:text-[22px] font-normal leading-snug group-hover:text-[#B08F3F] transition-colors">
                  {faq.q}
                </span>
                <svg
                  className={`w-4 h-4 text-[#B08F3F] shrink-0 mt-2 transition-transform duration-300 ${
                    open === i ? "rotate-45" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  open === i ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-[#55585F] text-[14px] lg:text-[15px] leading-[1.8] pb-7 pr-10 max-w-[620px]">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
