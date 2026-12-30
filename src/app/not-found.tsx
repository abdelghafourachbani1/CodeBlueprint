
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <h1 className="text-7xl font-bold text-black dark:text-white">
        404
      </h1>

      <h2 className="mt-6 text-2xl font-semibold text-black dark:text-white">
        Page Not Found
      </h2>

      <p className="mt-4 max-w-md text-zinc-600 dark:text-zinc-400">
        Sorry, the page you are looking for does not exist
        or may have been moved.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-full bg-black px-6 py-3 font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Back to Home
      </Link>

    </main>
  );
}
