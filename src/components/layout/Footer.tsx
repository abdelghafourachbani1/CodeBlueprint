import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Brand and description */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            CodeBlueprint
          </h2>

          <p className="mt-2 text-sm text-gray-600 max-w-md">
            Explore programming concepts and design patterns
            through practical tutorials and educational resources.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 mb-8">
          <Link href="/" className="text-sm text-gray-600 hover:text-blue-600">
            Home
          </Link>

          <Link href="/patterns" className="text-sm text-gray-600 hover:text-blue-600">
            Patterns
          </Link>

          <Link href="/about" className="text-sm text-gray-600 hover:text-blue-600">
            About
          </Link>
        </nav>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} CodeBlueprint. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
