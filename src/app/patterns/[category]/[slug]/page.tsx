
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllPatterns,
  getPatternBySlug,
  getCategoryBySlug,
} from "@/lib/patterns";
import type { Metadata } from "next";

interface PatternPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllPatterns().map((pattern) => ({
    category: pattern.category,
    slug: pattern.slug,
  }));
}

export async function generateMetadata({
  params,
}: PatternPageProps): Promise<Metadata> {
  const { category, slug } = await params;

  const pattern = getPatternBySlug(slug);

  if (!pattern || pattern.category !== category) {
    notFound();
  }

  const title = `${pattern.title} Design Pattern Explained`;
  const description = pattern.description;
  const url = `/patterns/${category}/${slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: `${title} | CodeBlueprint`,
      description,
      url,
      siteName: "CodeBlueprint",
      type: "article",
    },
  };
}

export default async function PatternPage({
  params,
}: PatternPageProps) {
  const { category, slug } = await params;

  const pattern = getPatternBySlug(slug);

  if (!pattern || pattern.category !== category) {
    notFound();
  }

  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    notFound();
  }

  const pageUrl = new URL(`/patterns/${category}/${slug}`,"localhost:3000").toString();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",

    headline: pattern.title,
    description: pattern.description,

    author: {
      "@type": "Organization",
      name: "CodeBlueprint",
    },

    publisher: {
      "@type": "Organization",
      name: "CodeBlueprint",
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <article className="motion-enter mt-4 sm:mt-10">
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
          {categoryData.title}
        </span>

        <h1 className="mt-4 text-4xl font-bold text-black dark:text-white">
          {pattern.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {pattern.description}
        </p>
      </article>

      <Link
        href={`/patterns/${category}`}
        className="mt-10 inline-block text-blue-600 hover:underline"
      >
        ← Back to {categoryData.title}
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
