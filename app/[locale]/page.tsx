import Image from "next/image"
import Link from "next/link"
import { getI18n, getScopedI18n } from "@/locales/server"
import { characters } from "@/data/characters";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getI18n()
  {/*const scopedT = await getScopedI18n('')*/}
  return (
    <main className="grid grid-cols-1 gap-8 sm:grid-cols-[1fr_220px] items-start px-4 py-10 md:gap-15 md:px-10">
      
      <section id="stories" className="border-1 border-black space-y-4">
        <article className="story-card">
          <Image src="/stories/I.png" alt="stories I" width={250} height={500} />
          <div className="story-content">
            <ul>
              <li><Link href="">Chapters I : ...</Link></li>
              <li><Link href="">Chapters II : ...</Link></li>
              <li><Link href="">Chapters III : ...</Link></li>
              <li><Link href="">Chapters IV : ...</Link></li>
              <li><Link href="">...</Link></li>
            </ul>
          </div>
        </article>
        <article className="story-card">
          <Image src="/stories/I.png" alt="stories I" width={150} height={300} />
          <div className="story-content">
            <ul>
              <li><Link href="">Chapters I : ...</Link></li>
              <li><Link href="">Chapters II : ...</Link></li>
              <li><Link href="">Chapters III : ...</Link></li>
              <li><Link href="">Chapters IV : ...</Link></li>
              <li><Link href="">...</Link></li>
            </ul>
          </div>
        </article>
      </section>


      <aside id="characters" className="border-1 border-black space-y-3">
          <h2>Monsters</h2>

          {characters.map((character) => (
            <article key={character.slug}>
              <Link href={`/${locale}/characters/${character.slug}`}>
                <Image src={character.thumbnails} alt={t(`characters.${character.slug}.name`)} width={500} height={500} />
                <h3>{t(`characters.${character.slug}.name`)}</h3>
                <p>{t(`characters.${character.slug}.description`)}</p>
              </Link>
            </article>
          ))}

      </aside>

    </main>
  );
}