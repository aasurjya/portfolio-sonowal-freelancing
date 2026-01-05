"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { loaderTimeline } from "@/lib/animations";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loaderTextRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const loaderText = loaderTextRef.current;

      // Pass null for letters as we aren't using them anymore
      loaderTimeline(null, loaderText, onComplete);
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="loader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary text-text-primary overflow-hidden"
    >
      <div className="loader-content flex flex-col items-center justify-center gap-4">
        <div
          ref={loaderTextRef}
          className="text-6xl md:text-9xl font-serif font-light text-accent-ivory tracking-tighter"
        >
          0%
        </div>
        <div className="text-xs font-mono tracking-[0.3em] text-text-secondary uppercase opacity-70">
          Initializing Dossier
        </div>
      </div>
    </div>
  );
}
