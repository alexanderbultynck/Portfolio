import Link from "next/link";
import { GITHUB_PROFILE_URL } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16">
      <p className="mb-2 text-sm font-medium uppercase tracking-wide text-blue-600">
        Student · Aspirant softwareontwikkelaar
      </p>
      <h1 className="mb-6 text-4xl font-bold sm:text-5xl">
        Hoi, ik ben Alexander Bultynck
      </h1>
      <p className="mb-8 max-w-2xl text-lg text-gray-600">
        Ik ben een student met een passie voor softwareontwikkeling. Ik leer
        graag nieuwe technologieën kennen, bouw projecten en werk continu aan
        mijn programmeervaardigheden.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/projecten"
          className="rounded-md bg-blue-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Bekijk mijn projecten
        </Link>
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-gray-300 px-5 py-2.5 font-medium transition-colors hover:border-blue-600 hover:text-blue-600"
        >
          GitHub
        </a>
      </div>
    </main>
  );
}
