import type { Metadata } from "next";
import Img from "@/components/Img";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Proprietress",
  description:
    "Pastor Mrs. Okeregbe Okiemute Elizabeth, founder and proprietress of Hephzibah Group of Schools.",
};

const facts = [
  { label: "Role", value: "Founder & Proprietress" },
  { label: "Professional Background", value: "Retired Permanent Secretary, PPEB" },
  { label: "School Established", value: "September 2009" },
  { label: "School Motto", value: "Knowledge and Excellence" },
];

export default function ProprietressPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-0 lg:min-h-[540px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Our Proprietress
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            A vision that continues
            <br />
            <em className="font-light text-[#D4B36A]">to inspire.</em>
          </h1>
          <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            The story of the educator who founded Hephzibah Group of Schools in
            September 2009.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[270px] sm:h-[440px] lg:h-auto lg:min-h-[540px]">
          <Img
            src="/images/proprietress-speaking.jpg"
            alt="Pastor Mrs. Okeregbe Okiemute Elizabeth addressing a school gathering"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-top"
            priority
          />
        </div>
      </section>

      {/* PROFILE */}
      <section className="flex flex-col lg:flex-row bg-[#F7F4ED]">
        <div className="relative w-full lg:w-[40%] h-[440px] sm:h-[560px] lg:h-auto lg:min-h-[700px]">
          <Img
            src="/images/proprietress-portrait.jpg"
            alt="Portrait of Pastor Mrs. Okeregbe Okiemute Elizabeth"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-top"
          />
        </div>
        <div className="w-full lg:w-[60%] px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 flex flex-col justify-center reveal">
          <p className="text-[#B08F3F] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
            About the Founder
          </p>
          <h2 className="text-[#0C1933] font-display font-normal leading-[1.05] mb-4 text-[clamp(1.9rem,3.6vw,2.75rem)]">
            Pastor Mrs. Okeregbe
            <br />
            Okiemute Elizabeth
          </h2>
          <p className="text-[#8A8D94] text-[12px] font-semibold tracking-[0.14em] uppercase mb-9">
            Retired Permanent Secretary, PPEB &middot; Asaba, Delta State
          </p>

          <div className="space-y-5 max-w-[580px] mb-10">
            <p className="text-[#44474D] text-[16px] lg:text-[17px] leading-[1.8]">
              Pastor Mrs. Okeregbe Okiemute Elizabeth is the Founder and
              Proprietress of Hephzibah Group of Schools. She served as a
              Permanent Secretary of the Post Primary Education Board (PPEB),
              Asaba, Delta State, a career marked by decades of professional
              service and deep commitment to the educational development of
              young people.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              With her extensive professional experience and passion for quality
              education, she established Hephzibah Group of Schools in September
              2009 with a clear vision: to provide a learning environment that
              develops not only academic knowledge but also the moral
              foundation, discipline and confidence that every child needs to
              succeed in life.
            </p>
            <p className="text-[#44474D] text-[16px] leading-[1.8]">
              Her understanding of education at both policy and institutional
              levels has deeply influenced the school&apos;s approach, combining
              academic rigour with character development, life skills and the
              kind of holistic nurturing that sets Hephzibah apart.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 border-t border-l border-[#DDD8CB] mb-10 max-w-[620px]">
            {facts.map((f) => (
              <div key={f.label} className="border-r border-b border-[#DDD8CB] px-6 py-6">
                <div className="text-[#B08F3F] text-[10px] font-bold tracking-[0.16em] uppercase mb-2">
                  {f.label}
                </div>
                <div className="text-[#0C1933] text-[14.5px] font-medium leading-snug">
                  {f.value}
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/admissions"
            className="bg-[#0C1933] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-8 py-4 w-fit hover:bg-[#B08F3F] transition-colors"
          >
            Enquire About Admission
          </Link>
        </div>
      </section>

      {/* THE VISION */}
      <section className="bg-[#0C1933] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-20 items-center reveal">
          <div>
            <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-5">
              The Vision
            </p>
            <h2 className="text-white font-display font-normal leading-[1.05] text-[clamp(2rem,4vw,3.25rem)]">
              An education built
              <br />
              <em className="font-light text-[#D4B36A]">on purpose.</em>
            </h2>
          </div>
          <div className="space-y-5">
            <p className="text-white/65 text-[16px] lg:text-[17px] leading-[1.8]">
              Her passion for academic excellence, discipline and the holistic
              development of children continues to inspire the school&apos;s
              commitment to nurturing young minds and preparing them for a
              successful future.
            </p>
            <p className="text-white/50 text-[16px] leading-[1.8]">
              Under her leadership, Hephzibah Group of Schools has grown into an
              institution where every child is encouraged to discover their
              abilities, develop their talents and strive for greatness, guided
              always by the values of knowledge, excellence and moral integrity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
