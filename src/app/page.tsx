import Link from "next/link";
import { categories } from "@/data/categories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn Design Patterns with TypeScript",
  description:
    "Explore Creational, Structural, and Behavioral design patterns with clear explanations and practical TypeScript examples.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    
    <section className="motion-enter mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-black dark:text-white sm:text-4xl">
          Explore Design Pattern Categories
        </h1>

        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Discover the three families of software design patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Link
            key={category.slug}
            href={`/patterns/${category.slug}`}
            style={{ animationDelay: `${index * 70}ms` }}
            className="motion-enter motion-card rounded-xl border border-zinc-200 p-6 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            <h3 className="text-xl font-semibold text-black dark:text-white">
              {category.title}
            </h3>

            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              {category.description}
            </p>
          </Link>
        ))}
      </div>
    </section>


  );
}
