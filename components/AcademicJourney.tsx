"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { sectionReveal } from "@/lib/animations";

export default function AcademicJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        sectionReveal(containerRef.current);
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const timeline = [
    {
      year: "2024–Present",
      role: "Master's Degree",
      detail: "Political Science",
      place: "Gauhati University",
    },
    {
      year: "2021–2024",
      role: "Bachelor's Degree",
      detail: "Political Science",
      place: "Dibrugarh University",
    },
    {
      year: "Ongoing",
      role: "Research Interests",
      detail: "International Relations & Strategic Studies (Independent)",
      place: "Primary Theme: The Administrative Implementation of Foreign Policy",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-16"
      aria-label="Academic and Professional Timeline"
    >
      <div className="md:w-1/3">
        <h2 className="reveal sticky top-32 text-sm font-mono tracking-[0.2em] text-text-secondary uppercase">
          Academic Journey
        </h2>
      </div>

      <div className="md:w-2/3 relative border-l border-text-secondary/20 pl-8 md:pl-16 space-y-16">
        <ul className="space-y-16">
          {timeline.map((item) => (
            <li key={`${item.year}-${item.role}`} className="reveal relative">
              <span
                className="absolute -left-[2.4rem] md:-left-[4.4rem] top-2 w-3 h-3 rounded-full bg-bg-secondary border border-text-secondary"
                aria-hidden="true"
              />
              <span className="text-xs font-mono text-accent-highlight tracking-widest mb-2 block">
                {item.year}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-accent-ivory mb-2">
                {item.role}
              </h3>
              <p className="text-text-primary text-lg font-light mb-1">
                {item.detail}
              </p>
              <p className="text-text-secondary text-sm">{item.place}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
