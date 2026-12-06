"use client";
import { useState, useEffect, useCallback } from "react";
import Img from "@/components/Img";

const categories = ["All", "Classroom", "Students", "Events", "Campus"];

// Varied flex-basis values give the rows an editorial rhythm; `grow` then
// stretches each row to the full width so no row is left short.
const WIDTHS = ["420px", "300px", "340px", "280px", "380px", "320px"];

const images = [
  { src: "/images/students-classroom-nursery.jpg", alt: "Nursery pupils in their classroom", cat: "Classroom" },
  { src: "/images/students-desks-primary.jpg", alt: "Primary pupils at their desks", cat: "Classroom" },
  { src: "/images/students-writing-primary.jpg", alt: "Pupils writing during a lesson", cat: "Classroom" },
  { src: "/images/students-secondary-class.jpg", alt: "Secondary students during a lesson", cat: "Classroom" },
  { src: "/images/students-artwork-nursery.jpg", alt: "Pupils presenting their artwork", cat: "Students" },
  { src: "/images/teacher-nursery-students.jpg", alt: "A teacher working with young pupils", cat: "Students" },
  { src: "/images/students-primary-writing.jpg", alt: "Pupils working through written exercises", cat: "Students" },
  { src: "/images/students-computer-lab.jpg", alt: "Students in the computer laboratory", cat: "Students" },
  { src: "/images/students-vocational-sewing.jpg", alt: "Students learning sewing as a practical skill", cat: "Students" },
  { src: "/images/awards-ceremony-crowd.jpg", alt: "Families gathered at a Hephzibah awards ceremony", cat: "Events" },
  { src: "/images/proprietress-speaking.jpg", alt: "The Proprietress addressing a school gathering", cat: "Events" },
  { src: "/images/proprietress-portrait.jpg", alt: "Portrait of the Proprietress", cat: "Events" },
  { src: "/images/school-building.jpg", alt: "The Hephzibah Group of Schools campus", cat: "Campus" },
];

export default function FullGallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    active === "All" ? images : images.filter((img) => img.cat === active);

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((i) => (i === null ? null : (i + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () =>
      setLightbox((i) =>
        i === null ? null : (i - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, next, prev]);

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-0 border-t border-l border-[#DDD8CB] mb-0">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActive(cat);
              setLightbox(null);
            }}
            className={`border-r border-b border-[#DDD8CB] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
              active === cat
                ? "bg-[#0C1933] text-white"
                : "bg-white text-[#0C1933] hover:bg-[#F7F4ED] hover:text-[#B08F3F]"
            }`}
            aria-pressed={active === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Justified grid: every row stretches edge to edge, so no gaps at any count */}
      <div className="flex flex-wrap">
        {filtered.map((img, i) => (
          <button
            key={img.src}
            className="relative overflow-hidden group grow h-[200px] sm:h-[250px] lg:h-[300px]"
            style={{ flexBasis: WIDTHS[i % WIDTHS.length] }}
            onClick={() => setLightbox(i)}
            aria-label={`View larger: ${img.alt}`}
          >
            <Img
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            />
            <span className="absolute inset-0 bg-[#0C1933]/0 group-hover:bg-[#0C1933]/35 transition-colors duration-300 flex items-center justify-center">
              <svg
                className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="lightbox-overlay"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white z-10 p-2"
            onClick={close}
            aria-label="Close viewer"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 p-3 border border-white/20 hover:border-white/50 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="relative w-full max-w-5xl mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1400}
              height={950}
              className="object-contain max-h-[80vh] w-full h-auto"
            />
            <div className="text-white/60 text-[12.5px] text-center mt-5 tracking-wide">
              {filtered[lightbox].alt}
              <span className="text-white/30 mx-2">&middot;</span>
              {lightbox + 1} / {filtered.length}
            </div>
          </div>

          <button
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 p-3 border border-white/20 hover:border-white/50 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
