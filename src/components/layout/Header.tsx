import Link from "next/link";

export function Header() {
    return (
        <header>
            <nav>
                <Link href="/">Home</Link>
                <Link href="/patterns">Patterns</Link>
                <Link href="/about">About</Link>
            </nav>
        </header>
    );
}