import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "CV",
};

export default function CV() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-10">
            <h1 className="mb-4 text-3xl font-bold">CV</h1>
            <p className="text-gray-600">Mijn CV komt hier binnenkort te staan.</p>
        </main>
    );
}
