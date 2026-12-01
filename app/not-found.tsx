import Link from "next/link";

export default function NotFound() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-16 text-center">
            <h1 className="mb-4 text-3xl font-bold">Pagina niet gevonden</h1>
            <p className="mb-6 text-gray-600">Deze pagina bestaat (nog) niet.</p>
            <Link href="/" className="text-blue-600 hover:underline">
                Terug naar home
            </Link>
        </main>
    );
}
