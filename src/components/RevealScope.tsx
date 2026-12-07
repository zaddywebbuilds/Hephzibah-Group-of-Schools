"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Reveals anything carrying the `reveal` class once it has reached the
 * viewport.
 *
 * The class ships in the server-rendered HTML so the hidden state is painted
 * on the first frame; this only ever adds `reveal-in`. That avoids the flash
 * you get when a script has to hide content that is already visible.
 *
 * This sweeps on scroll rather than using IntersectionObserver. An observer
 * only fires when the intersection ratio crosses a threshold, so jumping
 * straight past a section — an anchor link, a flung scroll, restoring a
 * scroll position — takes it from 0 below to 0 above without a callback, and
 * the content stays invisible for good.
 */
export default function RevealScope() {
  const pathname = usePathname();

  useEffect(() => {
    let pending = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.reveal-in)")
    );
    if (pending.length === 0) return;

    const revealAll = () => {
      pending.forEach((n) => n.classList.add("reveal-in"));
      pending = [];
    };

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll();
      return;
    }

    let frame = 0;

    const sweep = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      pending = pending.filter((n) => {
        if (n.getBoundingClientRect().top < limit) {
          n.classList.add("reveal-in");
          return false;
        }
        return true;
      });
      if (pending.length === 0) detach();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };

    function detach() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    sweep();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      detach();
    };
  }, [pathname]);

  return null;
}
