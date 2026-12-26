"use client"

import { useChangeLocale, useCurrentLocale } from "@/locales/client"

export default function LocaleSwitcher() {
    const locale = useCurrentLocale()
    const changeLocale = useChangeLocale()

    return (
        <>
            <button onClick={() => changeLocale("en")} className={locale === "en" ? "font-bold underline" : ""}>EN</button>
            <button onClick={() => changeLocale("fr")} className={locale === "fr" ? "font-bold underline" : ""}>FR</button>
        </>
    )
}