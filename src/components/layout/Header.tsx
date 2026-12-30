import Link from "next/link";

export default function Header() {
    return (
        <header>
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
                <Link className="rounded-sm font-semibold" href="/">Home</Link>
                <Link className="rounded-sm" href="/patterns">Patterns</Link>
                <Link className="rounded-sm" href="/about">About</Link>
            </nav>
        </header>
    );
}
