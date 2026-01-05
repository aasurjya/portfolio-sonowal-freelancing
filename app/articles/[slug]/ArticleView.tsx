"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import type { Article } from "@/data/articles";
import { articlePageEnter } from "@/lib/animations";

export default function ArticleView({ article }: { article: Article }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      articlePageEnter();
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <header className="mb-12">
        <h1 className="article-title text-4xl md:text-6xl font-serif text-accent-ivory mb-6 leading-tight">
          {article.title}
        </h1>
        <div className="article-meta flex gap-4 text-xs font-mono text-accent-highlight tracking-widest uppercase border-b border-text-secondary/20 pb-6">
          <span>{article.topic}</span>
          <span>·</span>
          <span>{article.year}</span>
        </div>
      </header>

      <div
        className="article-content editorial-text text-lg md:text-xl font-light leading-relaxed text-text-primary space-y-6"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Content is from trusted static data
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <div className="mt-24 text-center">
        <span className="text-xs font-mono text-text-secondary opacity-50 tracking-widest uppercase">
          — End —
        </span>
      </div>
    </div>
  );
}
