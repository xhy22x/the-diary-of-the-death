import { characters } from "@/data/characters";
import { getI18n } from "@/locales/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import BackButton from "../../components/back-button";

type Props = {
    params: Promise<{ locale: string; slug: string }>
}

export default function CharacterPage({ params }: Props) {
    return (
        <Suspense fallback={null}>
            <CharacterDetails params={params} />
        </Suspense>
    )
}

async function CharacterDetails({ params }: Props) {
    const { slug } = await params
    const character = characters.find((c) => c.slug === slug)
    
    if (!character) notFound()
    
    const t = await getI18n()

    const name = t(`characters.${character.slug}.name`)

    return (
        <article className="mx-auto max-w-2xl px-4 py-10 lg:max-w-4xl lg:px-8 lg:py-12">
            <BackButton />

            <Image src={character.main} alt={name} width={800} height={1000} className="w-full h-auto border border-black" />
                
            <dl className="mt-6 grid grid-cols-[90px_1fr] gap-2 border-y border-black py-3 sm:grid-cols-[110px_1fr] sm:gap-x-4 sm:gap-y-3 sm:py-4">
                <dt className="font-bold">{t("labels.name")}</dt>
                <dd><h1>{name}</h1></dd>

                <dt className="font-bold">{t("labels.age")}</dt>
                <dd>{t(`characters.${character.slug}.age`)}</dd>

                <dt className="font-bold">{t("labels.height")}</dt>
                <dd>{t(`characters.${character.slug}.height`)}</dd>

                <dt className="font-bold">{t("labels.information")}</dt>
                <dd className="leading-relaxed">{t(`characters.${character.slug}.information`)}</dd>
            </dl>

            {character.sketches.length > 0 && (
                <section className="mt-8">
                    <h2 className="text-xl font-bold">{t("labels.sketches")}</h2>
                    <div className="mt-3 grid grid-cols-2 gap-4">
                        {character.sketches.map((sketch) => (
                            <Image key={sketch} src={sketch} alt={`${name} sketch`} width={400} height={400} />
                        ))}
                    </div>
                </section>
            )}
        </article>
    )
}