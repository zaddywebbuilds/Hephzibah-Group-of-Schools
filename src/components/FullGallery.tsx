"use client";
import { useState } from "react";
import Img from "@/components/Img";

const categories = ["All", "Classroom", "Students", "Events", "School Building"];

const images = [
  { src: "/images/students-classroom-nursery.jpg", alt: "Students in the nursery classroom", cat: "Classroom" },
  { src: "/images/students-desks-primary.jpg", alt: "Primary students at their desks", cat: "Classroom" },
  { src: "/images/students-writing-primary.jpg", alt: "Students writing in class", cat: "Classroom" },
  { src: "/images/students-secondary-class.jpg", alt: "Secondary students in class", cat: "Classroom" },
  { src: "/images/students-artwork-nursery.jpg", alt: "Students with their artwork", cat: "Students" },
  { src: "/images/teacher-nursery-students.jpg", alt: "Teacher with nursery students", cat: "Students" },
  { src: "/images/students-primary-writing.jpg", alt: "Primary students writing", cat: "Students" },
  { src: "/images/students-computer-lab.jpg", alt: "Students in the computer lab", cat: "Students" },
  { src: "/images/students-vocational-sewing.jpg", alt: "Students learning vocational skills", cat: "Students" },
  { src: "/images/awards-ceremony-crowd.jpg", alt: "Hephzibah awards ceremony", cat: "Events" },
  { src: "/images/proprietress-speaking.jpg", alt: "School event", cat: "Events" },
  { src: "/images/proprietress-portrait.jpg", alt: "Our Proprietress", cat: "Events" },
  { src: "/images/school-building.jpg", alt: "Hephzibah Group of Schools building", cat: "School Building" },
];

export default function FullGallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.cat === active);

  return (
    <>
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-sm text-sm font-semibold transition-colors ${
              active === cat
                ? "bg-[#102248] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((img, i) => (
          <button
            key={img.src}
            className="relative h-52 rounded-sm overflow-hidden card-hover group"
            onClick={() => setLightbox(i)}
            aria-label={`View ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
              <svg className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightbox(null);
            if (e.key === "ArrowRight") setLightbox((lightbox + 1) % filtered.length);
            if (e.key === "ArrowLeft") setLightbox((lightbox - 1 + filtered.length) % filtered.length);
          }}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2" onClick={() => setLightbox(null)} aria-label="Close">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 p-2 bg-white/10 rounded-full"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filtered.length) % filtered.length); }}
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <div className="relative w-full max-w-4xl max-h-[85vh] mx-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1200}
              height={800}
              className="rounded-sm object-contain max-h-[85vh] w-full"
            />
            <div className="text-white/70 text-sm text-center mt-3">
              {filtered[lightbox].alt} · {lightbox + 1} / {filtered.length}
            </div>
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 p-2 bg-white/10 rounded-full"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filtered.length); }}
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
