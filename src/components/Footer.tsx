import Link from "next/link";
import Img from "@/components/Img";

const quickLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Our Proprietress", href: "/proprietress" },
  { label: "School Life", href: "/school-life" },
  { label: "Awards & Recognition", href: "/awards" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const divisions = [
  { label: "Creche", href: "/academics/creche" },
  { label: "Nursery", href: "/academics/nursery" },
  { label: "Primary", href: "/academics/primary" },
  { label: "Secondary", href: "/academics/secondary" },
  { label: "Academics Overview", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0C1933] text-white">
      <div className="max-w-[1320px] mx-auto px-7 sm:px-12 lg:px-16 pt-16 lg:pt-20 pb-12">
        <div className="grid gap-12 lg:gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3.5 mb-6">
              <div className="relative w-14 h-14 shrink-0">
                <Img
                  src="/images/school-logo.png"
                  alt="Hephzibah Group of Schools"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div
                  className="font-display font-bold text-white text-xl leading-none tracking-[0.08em] uppercase"
                >
                  Hephzibah
                </div>
                <div className="text-white/60 text-[9px] font-semibold tracking-[0.18em] uppercase leading-tight mt-1">
                  Group of Schools
                </div>
              </div>
            </div>
            <p className="text-[#D4B36A] font-display text-[20px] font-normal italic mb-5">
              Knowledge and Excellence
            </p>
            <p className="text-white/50 text-[14px] leading-[1.8] max-w-[320px]">
              Established in September 2009, Hephzibah Group of Schools provides
              education from Creche through Secondary level, built on academic
              strength, strong character and genuine care for every child.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Explore
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/55 text-[13.5px] hover:text-[#D4B36A] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions */}
          <div>
            <h3 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Academic Divisions
            </h3>
            <ul className="space-y-3.5">
              {divisions.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/55 text-[13.5px] hover:text-[#D4B36A] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Get in Touch
            </h3>
            <ul className="space-y-5">
              <li>
                <div className="text-white/35 text-[10px] font-semibold tracking-[0.16em] uppercase mb-1.5">
                  Telephone
                </div>
                <a
                  href="tel:+2348057924775"
                  className="text-white/80 text-[14px] hover:text-[#D4B36A] transition-colors"
                >
                  +234 805 792 4775
                </a>
              </li>
              <li>
                <div className="text-white/35 text-[10px] font-semibold tracking-[0.16em] uppercase mb-1.5">
                  Email
                </div>
                <a
                  href="mailto:okeregbeokiemute@gmail.com"
                  className="block text-white/80 text-[13.5px] hover:text-[#D4B36A] transition-colors break-all"
                >
                  okeregbeokiemute@gmail.com
                </a>
                <a
                  href="mailto:elokes2000@yahoo.com"
                  className="block text-white/80 text-[13.5px] hover:text-[#D4B36A] transition-colors mt-1.5 break-all"
                >
                  elokes2000@yahoo.com
                </a>
              </li>
              <li>
                <div className="text-white/35 text-[10px] font-semibold tracking-[0.16em] uppercase mb-1.5">
                  WhatsApp
                </div>
                <a
                  href="https://wa.me/2348057924775"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 text-[14px] hover:text-[#D4B36A] transition-colors"
                >
                  Chat with us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-7 sm:px-12 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-[12px]">
            &copy; {new Date().getFullYear()} Hephzibah Group of Schools. All
            rights reserved.
          </p>
          <p className="text-white/30 text-[11.5px] text-center sm:text-right">
            Enquiries sent from this website are delivered by email. We do not
            store personal information on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
