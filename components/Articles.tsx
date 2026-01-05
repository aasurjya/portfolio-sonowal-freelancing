"use client";

import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { articles } from "@/data/articles";
import { articleHover, articlesSectionReveal } from "@/lib/animations";

export default function Articles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      articlesSectionReveal();

      const items = listRef.current?.querySelectorAll(".article-item");
      items?.forEach((item) => {
        articleHover(item as HTMLElement);
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="articles relative py-32 px-6 md:px-12 max-w-7xl mx-auto"
      aria-label="Writings and Articles"
    >
      <div className="articles-header mb-24 flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-accent-ivory mb-4 overflow-hidden">
          <span className="inline-block">NOTES</span>{" "}
          <span className="inline-block">ON</span>{" "}
          <span className="inline-block">WORLD</span>{" "}
          <span className="inline-block">AFFAIRS</span>
        </h2>
        <p className="reveal text-text-secondary font-mono text-xs tracking-widest uppercase">
          Short reflections on geopolitics, diplomacy, and power
        </p>
      </div>

      <ul
        ref={listRef}
        className="articles-list flex flex-col border-t border-text-secondary/20"
      >
        {articles.map((article, i) => (
          <li
            key={article.slug}
            className="article-item group relative py-8 md:py-12 border-b border-text-secondary/20 cursor-pointer flex flex-col md:flex-row gap-6 md:items-baseline transition-colors list-none"
          >
            <Link
              href={`/articles/${article.slug}`}
              className="contents"
              aria-label={`Read article: ${article.title}`}
            >
              <span className="text-xs font-mono text-text-secondary md:w-24">
                0{i + 1}
              </span>

              <div className="flex-1">
                <h3 className="article-title text-2xl md:text-4xl font-serif text-text-primary mb-3">
                  {article.title}
                </h3>
                <p className="text-text-secondary font-light max-w-xl line-clamp-2">
                  {article.excerpt}
                </p>
              </div>

              <div className="md:w-32 flex flex-col md:items-end gap-2">
                <span className="text-xs font-mono text-accent-highlight uppercase tracking-wider">
                  {article.topic}
                </span>
                <span className="text-xs text-text-secondary">
                  {article.year}
                </span>
              </div>

              <ArrowUpRight className="absolute top-8 right-0 text-text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="reveal mt-16 text-center">
        <p className="text-xs font-mono text-text-secondary opacity-50">
          More writings forthcoming
        </p>
      </div>
    </section>
  );
}
