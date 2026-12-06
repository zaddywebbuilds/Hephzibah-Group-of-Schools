"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Img from "@/components/Img";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "About Us",
    dropdown: [
      { label: "Our Story", href: "/about" },
      { label: "Our Proprietress", href: "/proprietress" },
    ],
  },
  {
    label: "Academics",
    dropdown: [
      { label: "Creche", href: "/academics/creche" },
      { label: "Nursery", href: "/academics/nursery" },
      { label: "Primary", href: "/academics/primary" },
      { label: "Secondary", href: "/academics/secondary" },
    ],
  },
  {
    label: "School Life",
    dropdown: [
      { label: "School Life", href: "/school-life" },
      { label: "Awards & Recognition", href: "/awards" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  const handleMouseEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_16px_rgba(12,25,51,0.10)]" : "shadow-[0_1px_0_#e8e4da]"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-12 h-12">
            <Img
              src="/images/school-logo.png"
              alt="Hephzibah Group of Schools"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <div
              className="font-display font-bold text-[#0C1933] text-lg leading-none tracking-[0.08em] uppercase"
            >
              Hephzibah
            </div>
            <div className="text-[#0C1933] text-[9px] font-semibold tracking-[0.18em] uppercase leading-tight mt-0.5">
              Group of Schools
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`nav-link flex items-center gap-1.5 py-6 ${
                    item.dropdown.some((d) => pathname.startsWith(d.href)) ? "active" : ""
                  }`}
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup="true"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenDropdown(openDropdown === item.label ? null : item.label);
                    }
                    if (e.key === "Escape") setOpenDropdown(null);
                  }}
                >
                  {item.label}
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div
                  className={`absolute top-full left-0 w-52 bg-white shadow-xl border-t border-[#D4B36A] overflow-hidden transition-all duration-200 origin-top ${
                    openDropdown === item.label ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
                  }`}
                  role="menu"
                >
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      role="menuitem"
                      className={`block px-5 py-3.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                        pathname === sub.href
                          ? "text-[#D4B36A] bg-[#F7F4ED]"
                          : "text-[#0C1933] hover:text-[#D4B36A] hover:bg-[#F7F4ED]"
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className={`nav-link py-6 ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href="/admissions"
            className="bg-[#0C1933] text-white text-[11px] font-semibold uppercase tracking-widest px-6 py-3 hover:bg-[#D4B36A] hover:text-[#0C1933] transition-all duration-200"
          >
            Explore Admissions
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-[#0C1933]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    className="w-full flex items-center justify-between px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[#0C1933] hover:text-[#D4B36A] border-b border-gray-50 transition-colors"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                    aria-expanded={mobileExpanded === item.label}
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="bg-[#F7F4ED]">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block pl-10 pr-6 py-3 text-xs font-medium uppercase tracking-widest text-[#0C1933] hover:text-[#D4B36A] border-b border-white/60"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href!}
                  className="block px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[#0C1933] hover:text-[#D4B36A] border-b border-gray-50 transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <div className="p-5">
            <Link
              href="/admissions"
              className="block text-center bg-[#0C1933] text-white text-xs font-semibold uppercase tracking-widest py-4 hover:bg-[#D4B36A] hover:text-[#0C1933] transition-all"
            >
              Explore Admissions
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
