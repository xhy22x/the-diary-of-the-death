"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
    const router = useRouter();

    return (
        <button onClick={() => router.back()} className="mb-3 text-2xl cursor-pointer" >
            ←
        </button>
    )
}