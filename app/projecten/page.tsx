import type { Metadata } from "next";
import { connection } from "next/server";
import { getRepositories } from "@/lib/github";

export const metadata: Metadata = {
    title: "Projecten",
};

const dateFormatter = new Intl.DateTimeFormat("nl-BE", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

export default async function Projects() {
    // Bij elk bezoek opnieuw ophalen in plaats van tijdens de build.
    await connection();
    const repos = await getRepositories();

    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-10">
            <h1 className="mb-6 text-3xl font-bold">Mijn projecten</h1>

            {repos === null ? (
                <p className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
                    De projecten konden niet geladen worden. Probeer het later opnieuw.
                </p>
            ) : repos.length === 0 ? (
                <p className="text-gray-500">Geen repositories gevonden.</p>
            ) : (
                <ul className="grid grid-cols-2 gap-4">
                    {repos.map((repo) => (
                        <li key={repo.id}>
                            <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-full flex-col rounded-lg border border-gray-200 p-5 transition hover:border-blue-600 hover:shadow-sm"
                            >
                                <h2 className="mb-2 font-semibold wrap-break-word text-blue-600">
                                    {repo.name}
                                </h2>
                                <div className="flex flex-col gap-1 text-xs text-gray-500">
                                    {repo.language && <span>{repo.language}</span>}
                                    {repo.updatedAt && (
                                        <span>
                                            Bijgewerkt op: {dateFormatter.format(new Date(repo.updatedAt))}
                                        </span>
                                    )}
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}
