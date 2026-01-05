import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import ArticleView from "./ArticleView";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary py-24 px-6 md:px-12 flex justify-center">
      <article className="max-w-3xl w-full">
        <Link
          href="/#articles"
          className="inline-block text-xs font-mono tracking-widest text-text-secondary hover:text-accent-ivory mb-16 transition-colors uppercase"
        >
          ← Notes
        </Link>

        <ArticleView article={article} />
      </article>
    </main>
  );
}
