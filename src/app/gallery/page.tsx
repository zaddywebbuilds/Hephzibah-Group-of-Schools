import type { Metadata } from "next";
import FullGallery from "@/components/FullGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of life at Hephzibah Group of Schools: classrooms, students, events and campus.",
};

export default function GalleryPage() {
  return (
    <>
      {/* HERO — no photograph here: every image belongs to the grid below, and
          repeating one of them in a banner would show the same picture twice. */}
      <section className="bg-[#0C1933] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
          <div>
            <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
              Gallery
            </p>
            <h1 className="text-white font-display font-normal leading-[1.02] text-[clamp(2.25rem,5vw,3.75rem)]">
              Moments from{" "}
              <em className="font-light text-[#D4B36A]">our school.</em>
            </h1>
          </div>
          <p className="text-white/60 text-[16px] lg:text-[17px] leading-[1.75] max-w-[420px] lg:text-right lg:pb-2">
            A look at everyday life at Hephzibah Group of Schools, from
            classrooms and creative work to ceremonies and our campus.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white">
        <FullGallery />
      </section>
    </>
  );
}
