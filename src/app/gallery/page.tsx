import type { Metadata } from "next";
import FullGallery from "@/components/FullGallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse authentic photos from Hephzibah Group of Schools – classrooms, students, events and more.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-[#102248] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-[#C4891A] text-xs font-bold tracking-widest uppercase mb-3">Gallery</div>
          <h1 className="text-white text-4xl sm:text-5xl font-black mb-4">The Hephzibah Experience</h1>
          <p className="text-white/70 max-w-2xl text-lg">Authentic moments from our school community — classrooms, creativity, celebrations and life at Hephzibah.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FullGallery />
        </div>
      </section>
    </>
  );
}
