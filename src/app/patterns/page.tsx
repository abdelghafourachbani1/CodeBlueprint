
import Link from "next/link";
import { getAllPatterns, getCategoryBySlug } from "@/lib/patterns";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Patterns Catalogue",
  description:
    "Browse essential software design patterns and explore practical TypeScript implementations.",

  alternates: {
    canonical: "/patterns",
  },

  openGraph: {
    title: "Design Patterns Catalogue | CodeBlueprint",
    description:
      "Browse essential software design patterns and explore practical TypeScript implementations.",
    url: "/patterns",
    siteName: "CodeBlueprint",
    type: "website",
  },
};

export default function PatternsPage() {
  const patterns = getAllPatterns();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">

      {/* Page introduction */}
      <section className="motion-enter mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white">
          Design Patterns
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Discover essential software design patterns, understand their
          principles, and learn how to apply them through practical
          TypeScript examples.
        </p>
      </section>

      {/* Patterns catalogue */}
      <section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {patterns.map((pattern, index) => {
            const category = getCategoryBySlug(pattern.category);

            return (
              <article
                key={pattern.slug}
                style={{ animationDelay: `${Math.min(index * 55, 440)}ms` }}
                className="motion-enter motion-card flex flex-col rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
              >
                <span className="mb-3 text-sm font-medium text-zinc-500">
                  {category?.title ?? pattern.category}
                </span>

                <h2 className="text-xl font-semibold text-black dark:text-white">
                  {pattern.title}
                </h2>

                <p className="mt-3 flex-1 text-zinc-600 dark:text-zinc-400">
                  {pattern.description}
                </p>

                <Link
                  href={`/patterns/${pattern.category}/${pattern.slug}`}
                  className="mt-6 font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Learn more →
                </Link>
              </article>
            );
          })}

        </div>
      </section>

    </div>
  );
}
