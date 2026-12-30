import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn Design Patterns with TypeScript",
  description:
    "Explore Creational, Structural, and Behavioral design patterns with clear explanations and practical TypeScript examples.",
  alternates: {
    canonical: "/patterns",
  },
};

export default function Home() {
  return (
    
    <section className="w-full max-w-5xl px-6 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-black dark:text-white">
          Explore Design Pattern Categories
        </h2>

        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Discover the three families of software design patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/patterns/${category.slug}`}
            className="rounded-xl border border-zinc-200 p-6 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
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
