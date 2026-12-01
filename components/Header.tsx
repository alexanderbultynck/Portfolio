"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projecten", label: "Projecten" },
    { href: "/cv", label: "CV" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="bg-gray-100">
            <nav className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-2 p-4">
                {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`transition-colors duration-300 hover:text-blue-600 ${isActive ? "font-medium text-blue-600" : "text-gray-700"}`}
                        >
                            {link.label}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}
