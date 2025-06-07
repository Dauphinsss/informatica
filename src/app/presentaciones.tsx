"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PresentationSlides() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".slide");
      if (sections.length > 0) {
        gsap.to(sections, {
          yPercent: -100 * (sections.length - 1),
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            snap: {
              snapTo: 1 / (sections.length - 1),
              duration: 0.5,
              ease: "power1.inOut",
            },
            end: () => `+=${window.innerHeight * (sections.length - 1)}`,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section className="slide h-screen flex items-center justify-center bg-blue-500 text-white text-5xl font-bold">
        Slide 1
      </section>
      <section className="slide h-screen flex items-center justify-center bg-green-500 text-white text-5xl font-bold">
        Slide 2
      </section>
      <section className="slide h-screen flex items-center justify-center bg-red-500 text-white text-5xl font-bold">
        Slide 3
      </section>
    </div>
  );
}
