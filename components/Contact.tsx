"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { sectionReveal } from "@/lib/animations";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        sectionReveal(containerRef.current);
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto text-center"
      aria-label="Contact Information"
    >
      <div className="mb-16">
        <p className="reveal editorial-text text-2xl md:text-4xl font-light text-text-primary mb-8">
          “Open to academic discussions and global perspectives.”
        </p>
      </div>

      <div className="reveal flex justify-center gap-12">
        <a
          href="mailto:khusbusonowal@example.com"
          className="group relative text-sm font-mono tracking-[0.2em] text-text-secondary uppercase hover:text-accent-ivory transition-colors py-2"
          aria-label="Send an email to Khusbu Sonowal"
        >
          Email
          <span className="absolute bottom-0 left-1/2 w-0 h-px bg-accent-highlight -translate-x-1/2 group-hover:w-full transition-all duration-500 ease-out" />
        </a>

        <a
          href="https://linkedin.com"
          className="group relative text-sm font-mono tracking-[0.2em] text-text-secondary uppercase hover:text-accent-ivory transition-colors py-2"
          aria-label="Visit LinkedIn Profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
          <span className="absolute bottom-0 left-1/2 w-0 h-px bg-accent-highlight -translate-x-1/2 group-hover:w-full transition-all duration-500 ease-out" />
        </a>
      </div>

      <footer className="reveal mt-32 text-xs font-mono text-text-secondary/30 tracking-widest uppercase">
        © {new Date().getFullYear()} Khusbu Sonowal · Guwahati, India
      </footer>
    </section>
  );
}
