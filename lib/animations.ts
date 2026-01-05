import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 1.1 MASTER LOADER TIMELINE
export const loaderTimeline = (
  _letters: NodeListOf<Element> | null,
  loaderText: HTMLElement | null,
  onComplete: () => void,
) => {
  // Note: 'letters' might be null in the new design if we remove the text splitting,
  // but keeping signature for now or adapting.

  if (!loaderText) {
    onComplete();
    return gsap.timeline();
  }

  const mm = gsap.matchMedia();
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete,
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Phase 1: Counter Count-up (Fast & Precise)
    const counterObj = { value: 0 };

    tl.to(counterObj, {
      value: 100,
      duration: 1.5,
      ease: "expo.out",
      snap: { value: 1 },
      onUpdate: () => {
        if (loaderText) {
          loaderText.innerText = `${Math.round(counterObj.value)}%`;
        }
      },
    });

    // Phase 2: Exit (Curtain Reveal)
    tl.to(".loader-content", {
      opacity: 0,
      y: -50,
      duration: 0.5,
      ease: "power2.in",
    })
      .to(
        ".loader",
        {
          height: 0,
          duration: 1,
          ease: "expo.inOut",
          pointerEvents: "none",
        },
        "-=0.2",
      )
      .set("body", { overflow: "auto" });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    tl.to(".loader", {
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      pointerEvents: "none",
    }).set("body", { overflow: "auto" });
  });

  return tl;
};

// 1.2 HERO IDLE ANIMATION (POST-LOAD)
export const heroIdle = () => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.to(".hero-char", {
      y: () => gsap.utils.random(-2, 2),
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: { each: 0.08 },
    });
  });
};

// 1.4 HERO → SCROLL TRANSITION (ScrollTrigger)
export const heroScrollExit = () => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom+=20% top",
        scrub: true,
      },
    });

    tl.to(".hero-title", {
      y: -120,
      opacity: 0,
      filter: "blur(6px)",
    }).to(
      ".globe-canvas",
      {
        scale: 0.7,
        opacity: 0,
      },
      "<",
    );
  });
};

// 1.5 SECTION REVEAL ANIMATION (GLOBAL PATTERN)
export const sectionReveal = (section: HTMLElement) => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      section.querySelectorAll(".reveal"),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      },
    );
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(section.querySelectorAll(".reveal"), { y: 0, opacity: 1 });
  });
};

// 3.1 ARTICLES SECTION REVEAL
export const articlesSectionReveal = () => {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      ".articles-header span",
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: ".articles",
          start: "top 75%",
        },
      },
    );

    gsap.fromTo(
      ".article-item",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".articles-list",
          start: "top 75%",
        },
      },
    );
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(".articles-header span", { y: 0, opacity: 1 });
    gsap.set(".article-item", { y: 0, opacity: 1 });
  });
};

// 3.2 ARTICLE HOVER INTERACTION (Desktop Only)
export const articleHover = (item: HTMLElement) => {
  const mm = gsap.matchMedia();
  let cleanup = () => {};

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const enter = () => {
      gsap.to(item, {
        backgroundColor: "rgba(255,255,255,0.04)",
        duration: 0.3,
      });

      gsap.to(item.querySelector(".article-title"), {
        x: 12,
        duration: 0.3,
      });
    };

    const leave = () => {
      gsap.to(item, {
        backgroundColor: "transparent",
        duration: 0.3,
      });

      gsap.to(item.querySelector(".article-title"), {
        x: 0,
        duration: 0.3,
      });
    };

    item.addEventListener("mouseenter", enter);
    item.addEventListener("mouseleave", leave);

    cleanup = () => {
      item.removeEventListener("mouseenter", enter);
      item.removeEventListener("mouseleave", leave);
    };
  });

  return cleanup;
};

// 5.2 ARTICLE PAGE ENTRY ANIMATION
export const articlePageEnter = () => {
  const mm = gsap.matchMedia();
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    tl.fromTo(
      ".article-title",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
    )
      .fromTo(
        ".article-meta",
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        "-=0.4",
      )
      .fromTo(
        ".article-content p",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
        },
        "-=0.2",
      );
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(".article-title", { y: 0, opacity: 1 });
    gsap.set(".article-meta", { opacity: 1 });
    gsap.set(".article-content p", { y: 0, opacity: 1 });
  });

  return tl;
};
