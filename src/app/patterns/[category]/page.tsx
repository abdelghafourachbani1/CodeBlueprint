
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategoryBySlug,
  getPatternsByCategory,
} from "@/lib/patterns";
import Breadcrumbs from "@/components/Breadcrumbs";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { category: categorySlug } = await params;

  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const patterns = getPatternsByCategory(categorySlug);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Design Patterns", href: "/patterns" },
          { label: category.title },
        ]}
      />

      <section className="mb-12 mt-8">
        <h1 className="text-4xl font-bold text-black dark:text-white">
          {category.title}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          {category.description}
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-black dark:text-white">
          Patterns in this category
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {patterns.map((pattern) => (
            <article
              key={pattern.slug}
              className="flex flex-col rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
            >
              <h3 className="text-xl font-semibold text-black dark:text-white">
                {pattern.title}
              </h3>

              <p className="mt-3 flex-1 text-zinc-600 dark:text-zinc-400">
                {pattern.description}
              </p>

              <Link
                href={`/patterns/${categorySlug}/${pattern.slug}`}
                className="mt-6 font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Learn more →
              </Link>
            </article>
          ))}

        </div>
      </section>

      <Link
        href="/patterns"
        className="mt-10 inline-block text-blue-600 hover:underline"
      >
        ← Back to all patterns
      </Link>

    </main>
  );
}
