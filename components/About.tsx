"use client";

import gsap from "gsap";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { sectionReveal } from "@/lib/animations";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        sectionReveal(containerRef.current);
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const keywords = [
    "International Relations",
    "Strategic Studies",
    "Foreign Policy Implementation",
    "Public Administration",
    "Act East Policy",
    "Regional Connectivity",
    "Bureaucratic Coordination",
    "State Capacity",
  ];

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center"
    >
      {/* Editorial Image Layout */}
      <div className="lg:w-5/12 reveal relative group w-full hover-trigger">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm w-full">
          {/* Placeholder for Profile Image - Replace with real image */}
          <Image
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1000&auto=format&fit=crop"
            alt="Khusbu Sonowal"
            fill
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out scale-105 group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-bg-primary/20 mix-blend-multiply" />
        </div>

        {/* Decorative caption */}
        <div className="absolute -right-8 bottom-12 rotate-90 origin-right text-[10px] font-mono tracking-widest text-accent-highlight uppercase hidden md:block">
          Portrait 01 · 2026
        </div>
      </div>

      <div className="lg:w-7/12 space-y-12">
        <div className="space-y-6">
          <h2 className="reveal text-xs font-mono tracking-[0.3em] text-accent-highlight uppercase flex items-center gap-4">
            <span className="w-8 h-px bg-accent-highlight"></span>
            The Thinker
          </h2>
          <p className="reveal editorial-text text-2xl md:text-4xl font-light leading-relaxed text-text-primary">
            I am a postgraduate student deeply interested in the administrative
            dimensions of strategic statecraft and how bureaucratic efficiency
            dictates the success of foreign policy.
          </p>
          <p className="reveal font-sans text-lg text-text-secondary leading-relaxed max-w-xl">
            My research explores the intersection between International Relations
            and Public Administration, focusing on the 'Act East' policy and how
            regional governance frameworks translate diplomatic strategy into
            infrastructure and security outcomes.
          </p>
        </div>

        <div className="reveal pt-8 border-t border-text-secondary/10">
          <h3 className="text-xs font-mono tracking-widest text-text-secondary uppercase mb-6">
            Core Competencies
          </h3>
          <ul className="grid grid-cols-2 gap-4">
            {keywords.map((keyword) => (
              <li
                key={keyword}
                className="flex items-center gap-3 text-lg font-serif italic text-accent-ivory"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-highlight" />
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
