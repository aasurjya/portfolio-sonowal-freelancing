"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { soundManager } from "@/components/SoundManager";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation: Scatter from small to big
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Select all characters
      const chars = document.querySelectorAll(".hero-char");

      // Set initial random scattered state
      gsap.set(chars, {
        opacity: 0,
        scale: 0, // Starts small
        x: () => gsap.utils.random(-800, 800), // Scattered horizontally
        y: () => gsap.utils.random(-600, 600), // Scattered vertically
        rotation: () => gsap.utils.random(-180, 180), // Random rotation
      });

      // Animate to final position
      tl.to(chars, {
        opacity: 1,
        scale: 1, // Grows to normal size
        x: 0,
        y: 0,
        rotation: 0,
        duration: 2.5,
        stagger: {
          amount: 1,
          from: "random",
        },
        ease: "elastic.out(1, 0.4)", // Bouncy, organic arrival
      }).from(
        ".hero-meta-item",
        {
          y: 20,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=2.0",
      );

      // Magnetic Effect for Title
      const title = titleRef.current;
      if (title) {
        const handleMouseMove = (e: MouseEvent) => {
          const { left, top, width, height } = title.getBoundingClientRect();
          const x = (e.clientX - left - width / 2) / 30;
          const y = (e.clientY - top - height / 2) / 30;

          gsap.to(title, { x, y, duration: 1, ease: "power2.out" });
        };

        const handleMouseLeave = () => {
          gsap.to(title, { x: 0, y: 0, duration: 1, ease: "power2.out" });
        };

        const handleMouseEnter = () => {
          soundManager.playHoverSound();
        };

        title.addEventListener("mousemove", handleMouseMove);
        title.addEventListener("mouseleave", handleMouseLeave);
        title.addEventListener("mouseenter", handleMouseEnter);

        return () => {
          title.removeEventListener("mousemove", handleMouseMove);
          title.removeEventListener("mouseleave", handleMouseLeave);
          title.removeEventListener("mouseenter", handleMouseEnter);
        };
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const renderSplitText = (text: string) => {
    return text.split("").map((char, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: Static text splitting for animation
      <span key={i} className="hero-char inline-block will-change-transform">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      ref={containerRef}
      className="hero relative h-screen w-full flex flex-col justify-between p-8 md:p-12 overflow-hidden bg-bg-primary"
    >
      {/* Top Navigation / Meta */}
      <div className="relative z-10 flex justify-between items-start text-xs font-mono tracking-widest text-accent-ivory mix-blend-difference">
        <div className="flex flex-col gap-1">
          <span className="hero-meta-item block">KHUSBU SONOWAL</span>
          <span className="hero-meta-item block opacity-60">
            PORTFOLIO 2026
          </span>
        </div>
        <div className="text-right flex flex-col gap-1">
          <span className="hero-meta-item block">BASED IN GUWAHATI</span>
          <span className="hero-meta-item block opacity-60">
            SCROLL TO EXPLORE
          </span>
        </div>
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pointer-events-none">
        <h1
          ref={titleRef}
          className="hero-title relative z-20 flex flex-col items-center justify-center mix-blend-difference pointer-events-auto cursor-none"
        >
          <div className="leading-[0.85]">
            <span className="block text-[16vw] md:text-[13vw] font-serif font-light text-accent-ivory tracking-tighter hover:text-accent-highlight transition-colors duration-500">
              {renderSplitText("KHUSBU")}
            </span>
          </div>

          <div className="leading-[0.85]">
            <span className="block text-[16vw] md:text-[13vw] font-serif font-light text-accent-ivory tracking-tighter italic pr-4 hover:text-accent-highlight transition-colors duration-500">
              {renderSplitText("SONOWAL")}
            </span>
          </div>
        </h1>

        <div className="mt-12 overflow-hidden">
          <p className="hero-meta-item text-sm md:text-base font-mono text-accent-ivory/80 tracking-widest uppercase mix-blend-difference">
            Foreign Politics · Global Affairs
          </p>
        </div>
      </div>

      {/* Bottom Meta */}
      <div className="relative z-10 flex justify-between items-end text-xs font-mono tracking-widest text-accent-ivory mix-blend-difference">
        <div className="max-w-xs">
          <p className="hero-meta-item leading-relaxed">
            Exploring the intersection of diplomacy, power structures, and
            global narratives.
          </p>
        </div>
      </div>
    </section>
  );
}
