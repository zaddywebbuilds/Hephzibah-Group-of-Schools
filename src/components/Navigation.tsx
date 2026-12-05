"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      { label: "Our Story", href: "/about" },
      { label: "Our Proprietress", href: "/proprietress" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    dropdown: [
      { label: "Overview", href: "/academics" },
      { label: "Creche", href: "/academics/creche" },
      { label: "Nursery", href: "/academics/nursery" },
      { label: "Primary", href: "/academics/primary" },
      { label: "Secondary", href: "/academics/secondary" },
    ],
  },
  { label: "School Life", href: "/school-life" },
  { label: "Awards & Recognition", href: "/awards" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-14 h-14">
            <Image
              src="/images/school-logo.png"
              alt="Hephzibah Group of Schools Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <div className="text-[#102248] font-black text-xl leading-none tracking-wide">
              HEPHZIBAH
            </div>
            <div className="text-[#102248] font-semibold text-xs tracking-widest uppercase leading-tight">
              GROUP OF SCHOOLS
            </div>
            <div className="text-[#BF1A1A] font-bold text-[9px] tracking-widest uppercase mt-0.5">
              KNOWLEDGE AND EXCELLENCE
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className={`nav-link flex items-center gap-1 text-sm py-7 ${pathname.startsWith(link.href) ? "active" : ""}`}>
                  {link.label}
                  <svg className="w-3.5 h-3.5 mt-0.5 transition-transform duration-200 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`absolute top-full left-0 w-52 bg-white shadow-xl border border-gray-100 rounded-sm overflow-hidden transition-all duration-200 origin-top ${openDropdown === link.label ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible"}`}>
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#FDF3DC] hover:text-[#C4891A] font-medium transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`nav-link text-sm py-7 ${pathname === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 text-[#102248]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                className="block px-5 py-3.5 text-sm font-semibold text-[#102248] hover:text-[#C4891A] hover:bg-[#FDF3DC] border-b border-gray-50"
              >
                {link.label}
              </Link>
              {link.dropdown && (
                <div className="bg-gray-50">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-8 py-2.5 text-sm text-gray-600 hover:text-[#C4891A]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="p-4">
            <Link
              href="/admissions"
              className="btn-gold block text-center text-sm py-3 px-6 rounded-sm font-semibold"
            >
              Enquire About Admission
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
