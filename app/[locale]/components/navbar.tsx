import Link from "next/link";
import Image from "next/image";
import { getCurrentLocale, getI18n } from "@/locales/server";
import LocaleSwitcher from "./local-switcher";

const Navbar = async () => {
    const locale = await getCurrentLocale()
    const t = await getI18n()
 
    return (
        <nav className="grid grid-cols-3 items-center border-b border-black px-6 py-2">
            
            {/* Logo */}
            <div className="justify-self-start">
                <Link href={`/${locale}`}>
                    <Image src="/logo.png" alt="logo" width={100} height={100} />
                </Link>
            </div>

            {/* Search bar */}
            <div className="justify-self-center">
                <p>[barre de recherche]</p>
            </div>

            {/* Nothing */}
            <div className="justify-self-end">
                <LocaleSwitcher />
            </div>
        </nav>
    )
}

export default Navbar;