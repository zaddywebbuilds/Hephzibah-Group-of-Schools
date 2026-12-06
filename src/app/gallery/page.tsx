import type { Metadata } from "next";
import Img from "@/components/Img";
import FullGallery from "@/components/FullGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of life at Hephzibah Group of Schools: classrooms, students, events and campus.",
};

export default function GalleryPage() {
  return (
    <>
      {/* HERO */}
      <section className="flex flex-col lg:flex-row">
        <div className="bg-[#0C1933] w-full lg:w-[48%] flex flex-col justify-center px-7 sm:px-12 lg:px-16 xl:px-20 py-16 lg:py-24 min-h-[320px] lg:min-h-[460px]">
          <p className="text-[#D4B36A] text-[10px] font-bold tracking-[0.24em] uppercase mb-6">
            Gallery
          </p>
          <h1 className="text-white font-display font-normal leading-[1.02] mb-6 text-[clamp(2.25rem,5vw,3.75rem)]">
            Moments from
            <br />
            <em className="font-light text-[#D4B36A]">our school.</em>
          </h1>
          <p className="text-white/65 text-[15px] lg:text-[17px] leading-[1.75] max-w-[460px]">
            A look at everyday life at Hephzibah Group of Schools, from
            classrooms and creative work to ceremonies and our campus.
          </p>
        </div>
        <div className="relative w-full lg:w-[52%] h-[280px] sm:h-[380px] lg:h-auto lg:min-h-[460px]">
          <Img
            src="/images/students-artwork-nursery.jpg"
            alt="Pupils presenting their artwork at Hephzibah Group of Schools"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white">
        <FullGallery />
      </section>
    </>
  );
}
