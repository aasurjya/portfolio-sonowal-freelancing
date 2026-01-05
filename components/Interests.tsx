"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef, useState } from "react";
import { sectionReveal } from "@/lib/animations";

export default function Interests() {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        sectionReveal(containerRef.current);
      }

      // Move reveal image with mouse
      const moveReveal = (e: MouseEvent) => {
        if (!revealRef.current) return;

        const { clientX, clientY } = e;

        gsap.to(revealRef.current, {
          x: clientX,
          y: clientY,
          duration: 0.6,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", moveReveal);
      return () => window.removeEventListener("mousemove", moveReveal);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const interests = [
    {
      region: "South Asia",
      focus: "Power dynamics & regional diplomacy",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop",
    },
    {
      region: "Europe",
      focus: "Security alliances & policy frameworks",
      image:
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
    },
    {
      region: "Middle East",
      focus: "Conflict, ideology & negotiations",
      image:
        "https://images.unsplash.com/photo-1548247661-3d7905f0d6dc?q=80&w=800&auto=format&fit=crop",
    },
    {
      region: "Global South",
      focus: "Development & political identity",
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto cursor-default"
      aria-label="Areas of Focus and Research Interests"
    >
      <h2 className="reveal text-xs font-mono tracking-[0.3em] text-accent-highlight uppercase mb-16 flex items-center gap-4">
        <span className="w-8 h-px bg-accent-highlight"></span>
        Areas of Focus
      </h2>

      {/* Floating Reveal Image - Fixed position to follow cursor globally when active */}
      <div
        ref={revealRef}
        className="fixed top-0 left-0 w-[300px] h-[200px] pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:block overflow-hidden rounded-sm"
        style={{
          opacity: activeImage ? 1 : 0,
          visibility: activeImage ? "visible" : "hidden",
        }}
      >
        <div className="relative w-full h-full">
          {activeImage && (
            <img
              src={activeImage}
              alt="Interest Preview"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-0 border-t border-text-secondary/20">
        {interests.map((item) => (
          <li
            key={item.region}
            className="reveal group relative py-12 border-b border-text-secondary/20 transition-all duration-500 hover:px-8 list-none hover-trigger"
            onMouseEnter={() => setActiveImage(item.image)}
            onMouseLeave={() => setActiveImage(null)}
          >
            {/* Background Hover Effect */}
            <div className="absolute inset-0 bg-text-primary/5 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-center" />

            <div className="relative flex flex-col md:flex-row md:items-baseline justify-between gap-4 z-10">
              <h3 className="text-4xl md:text-5xl font-serif text-text-primary group-hover:text-accent-ivory transition-colors duration-300 group-hover:translate-x-4 ease-out">
                {item.region}
              </h3>
              <p className="text-text-secondary font-light text-sm md:text-lg group-hover:text-text-primary transition-colors duration-300 font-mono tracking-wide">
                {item.focus}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
