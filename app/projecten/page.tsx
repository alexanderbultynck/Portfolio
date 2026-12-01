import type { Metadata } from "next";
import { getRepositories } from "@/lib/github";

export const metadata: Metadata = {
    title: "Projecten",
};

// Pagina maximaal één keer per uur opnieuw genereren (ISR).
export const revalidate = 3600;

const dateFormatter = new Intl.DateTimeFormat("nl-BE", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

export default async function Projects() {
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
                <ul className="grid gap-4 sm:grid-cols-2">
                    {repos.map((repo) => (
                        <li key={repo.id}>
                            <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-full flex-col rounded-lg border border-gray-200 p-5 transition hover:border-blue-600 hover:shadow-sm"
                            >
                                <h2 className="mb-2 font-semibold text-blue-600">
                                    {repo.name}
                                </h2>
                                <p className="mb-4 flex-1 text-sm text-gray-600">
                                    {repo.description ?? "Geen beschrijving."}
                                </p>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                                    {repo.language && <span>{repo.language}</span>}
                                    {repo.stars > 0 && <span>★ {repo.stars}</span>}
                                    {repo.updatedAt && (
                                        <span>
                                            Bijgewerkt {dateFormatter.format(new Date(repo.updatedAt))}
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
