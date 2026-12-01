import type { Metadata } from "next";
import { GITHUB_PROFILE_URL } from "@/lib/site";

export const metadata: Metadata = {
    title: "Contact",
};

export default function Contact() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-10">
            <h1 className="mb-4 text-3xl font-bold">Contact</h1>
            <p className="mb-4 text-gray-600">
                Interesse in samenwerken of een vraag? Je vindt me op:
            </p>
            <ul className="space-y-2">
                <li>
                    <a
                        href={GITHUB_PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        GitHub
                    </a>
                </li>
            </ul>
        </main>
    );
}
