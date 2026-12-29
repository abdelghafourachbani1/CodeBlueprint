import { patterns } from "@/data/patterns";
import { categories } from "@/data/categories";
import { Pattern, Category } from "@/types/pattern";

export function getAllPatterns(): Pattern[] {
    return patterns;
}

export function getPatternBySlug(slug: string): Pattern | undefined {
    return patterns.find((pattern) => pattern.slug === slug);
}

export function getPatternsByCategory(categorySlug: string): Pattern[] {
    return patterns.filter((pattern) => pattern.category === categorySlug);
}

export function getAllCategories(): Category[] {
    return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find((category) => category.slug === slug);
}