import type { Metadata } from "next";
import Img from "@/components/Img";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Hephzibah Group of Schools by phone, email or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[480px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Contact
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            We&apos;d love to
            <br />
            <em className="font-light text-[#D4B36A]">hear from you.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            Whether you have a question about admissions, school programmes or
            anything else, our team is ready to help.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[300px] sm:h-[380px] lg:h-auto lg:min-h-[480px]">
          <Img
            src="/images/school-building.jpg"
            alt="The Hephzibah Group of Schools campus"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* DETAILS + FORM */}
      <section className="bg-[#F7F4ED] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 reveal">
          {/* Details */}
          <div>
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Contact Information
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-10 text-[clamp(1.9rem,3.6vw,2.75rem)]">
              Reach the school
              <br />
              <em className="font-light">directly.</em>
            </h2>

            <div className="border-t border-[#DDD8CB]">
              <div className="py-6 border-b border-[#DDD8CB]">
                <div className="text-[#B08F3F] text-[10px] font-bold tracking-[0.16em] uppercase mb-2.5">
                  Telephone
                </div>
                <a
                  href="tel:+2348057924775"
                  className="text-[#0C1933] font-display text-[24px] font-normal hover:text-[#B08F3F] transition-colors"
                >
                  +234 805 792 4775
                </a>
                <p className="text-[#8A8D94] text-[12.5px] mt-2">
                  Monday to Friday, during school hours
                </p>
              </div>

              <div className="py-6 border-b border-[#DDD8CB]">
                <div className="text-[#B08F3F] text-[10px] font-bold tracking-[0.16em] uppercase mb-2.5">
                  Email
                </div>
                <a
                  href="mailto:okeregbeokiemute@gmail.com"
                  className="block text-[#0C1933] text-[16px] hover:text-[#B08F3F] transition-colors break-all"
                >
                  okeregbeokiemute@gmail.com
                </a>
                <a
                  href="mailto:elokes2000@yahoo.com"
                  className="block text-[#0C1933] text-[16px] hover:text-[#B08F3F] transition-colors mt-2 break-all"
                >
                  elokes2000@yahoo.com
                </a>
              </div>

              <div className="py-6 border-b border-[#DDD8CB]">
                <div className="text-[#B08F3F] text-[10px] font-bold tracking-[0.16em] uppercase mb-2.5">
                  WhatsApp
                </div>
                <a
                  href="https://wa.me/2348057924775"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0C1933] text-[16px] hover:text-[#B08F3F] transition-colors"
                >
                  Chat with us on WhatsApp
                </a>
              </div>

              <div className="py-6 border-b border-[#DDD8CB]">
                <div className="text-[#B08F3F] text-[10px] font-bold tracking-[0.16em] uppercase mb-2.5">
                  Established
                </div>
                <p className="text-[#0C1933] text-[16px]">September 2009</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              Send a Message
            </p>
            <h2 className="text-[#0C1933] font-display font-normal leading-[1.03] mb-10 text-[clamp(1.9rem,3.6vw,2.75rem)]">
              How can we help?
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
