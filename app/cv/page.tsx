import type { Metadata } from "next";
import Image from "next/image";
import cvImage from "./cv.webp";

export const metadata: Metadata = {
    title: "CV",
};

export default function CV() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-10">
            <h1 className="mb-6 text-3xl font-bold">CV</h1>
            <Image
                src={cvImage}
                alt="CV van Alexander Bultynck"
                preload
                sizes="(min-width: 896px) 848px, calc(100vw - 48px)"
                className="h-auto w-full rounded-lg border border-gray-200 shadow-sm"
            />
        </main>
    );
}
