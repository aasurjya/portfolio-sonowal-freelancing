"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Move cursor logic
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);

    // Add hover listeners to interactive elements
    const addListeners = () => {
      const interactiveElements = document.querySelectorAll(
        "a, button, .hover-trigger",
      );
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverStart);
        el.addEventListener("mouseleave", handleHoverEnd);
      });
      return interactiveElements;
    };

    let elements = addListeners();

    // Re-run on navigation (simple timeout hack or use pathname if available,
    // but generally this component mounts once in layout)
    const observer = new MutationObserver(() => {
      elements = addListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart);
        el.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, []);

  // Effect to handle hover state animation
  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    if (isHovering) {
      gsap.to(cursor, { scale: 0, duration: 0.3 });
      gsap.to(follower, {
        scale: 3,
        backgroundColor: "rgba(255, 255, 255, 0.1)", // Subtle white overlay instead of difference
        mixBlendMode: "normal", // Normal blend mode to avoid color inversion
        duration: 0.3,
      });
    } else {
      gsap.to(cursor, { scale: 1, duration: 0.3 });
      gsap.to(follower, {
        scale: 1,
        backgroundColor: "transparent",
        mixBlendMode: "normal",
        duration: 0.3,
      });
    }
  }, [isHovering]);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-3 h-3 bg-accent-ivory rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 shadow-sm"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-12 h-12 border border-accent-ivory rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out"
      />
    </>
  );
}
