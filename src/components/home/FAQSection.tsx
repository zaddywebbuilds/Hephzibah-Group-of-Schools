"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What educational sections does Hephzibah Group of Schools offer?",
    a: "We provide education from Creche through to Secondary level, covering four sections: Creche, Nursery, Primary and Secondary. Each section is designed to meet the developmental and academic needs of children at every stage of their growth.",
  },
  {
    q: "When was Hephzibah Group of Schools established?",
    a: "Hephzibah Group of Schools was established in September 2009 by Pastor Mrs. Okeregbe Okiemute Elizabeth — a retired Permanent Secretary of the Post Primary Education Board (PPEB), Asaba, Delta State.",
  },
  {
    q: "How can I enquire about admission?",
    a: "You can reach us by telephone on +234 805 792 4775, by email at okeregbeokiemute@gmail.com or elokes2000@yahoo.com, or via WhatsApp. Our team will be happy to guide you through the admission process and answer any questions you may have.",
  },
  {
    q: "Can I arrange a visit to the school?",
    a: "We welcome visits from prospective parents and guardians. Please contact us by phone or email to schedule a visit at a convenient time. Meeting our team and seeing the school environment in person is a great first step.",
  },
  {
    q: "How does the school approach academic and character development?",
    a: "At Hephzibah, we believe education goes beyond the classroom. We combine sound academic instruction with character formation, discipline, confidence-building and essential life skills — guided by our motto, Knowledge and Excellence.",
  },
  {
    q: "How can I contact the school?",
    a: "You can contact us by phone on +234 805 792 4775, by email at okeregbeokiemute@gmail.com or elokes2000@yahoo.com, or via WhatsApp using the same number. We are always ready to assist prospective families.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border border-gray-200 rounded-sm overflow-hidden"
        >
          <button
            className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-semibold text-[#102248] text-sm leading-relaxed">{faq.q}</span>
            <svg
              className={`w-5 h-5 text-[#C4891A] shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
            </svg>
          </button>
          <div
            className={`overflow-hidden transition-all duration-350 ease-in-out ${open === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
              {faq.a}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
