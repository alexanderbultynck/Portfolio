import { Octokit, RequestError } from "octokit";
import { RepositoryInfo } from "@/types/github";
import { GITHUB_USERNAME } from "@/lib/site";

// Zonder token geldt een limiet van 60 aanvragen per uur per IP-adres.
// Zet GITHUB_TOKEN in .env.local (lokaal) en als secret in Cloudflare.
// De throttling-plugin van octokit wacht standaard tot de rate limit voorbij is
// (tot een uur). Voor een webpagina willen we liever meteen falen.
const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN,
    throttle: {
        onRateLimit: () => false,
        onSecondaryRateLimit: () => false,
    },
});

const API_VERSION = "2026-03-10";

/**
 * Haalt de publieke repositories op, recentst bijgewerkt eerst.
 * Forks, gearchiveerde repo's en de profiel-README-repo worden weggefilterd.
 * Geeft `null` terug als GitHub niet bereikbaar is, zodat de pagina
 * een foutmelding kan tonen in plaats van "geen projecten".
 */
export async function getRepositories(): Promise<RepositoryInfo[] | null> {
    try {
        const repos = await octokit.paginate(octokit.rest.repos.listForUser, {
            username: GITHUB_USERNAME,
            type: "owner",
            sort: "pushed",
            direction: "desc",
            per_page: 100,
            request: { signal: AbortSignal.timeout(10_000) },
            headers: {
                "X-GitHub-Api-Version": API_VERSION,
            },
        });

        return repos
            .filter((repo) => !repo.fork && !repo.archived && repo.name.toLowerCase() !== GITHUB_USERNAME)
            .map((repo): RepositoryInfo => ({
                id: Number(repo.id),
                name: repo.name,
                description: repo.description,
                url: repo.html_url,
                language: repo.language ?? null,
                stars: repo.stargazers_count ?? 0,
                updatedAt: repo.pushed_at ?? null,
            }));
    } catch (error) {
        if (error instanceof RequestError) {
            console.error(`GitHub API Error [${error.status}]: ${error.message}`);
        } else {
            console.error("Onverwachte fout:", error);
        }
        return null;
    }
}
