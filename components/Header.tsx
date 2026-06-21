"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { List, X as CloseIcon } from "@phosphor-icons/react/dist/ssr";

interface HeaderDict {
  home: string;
  properties: string;
  ourStory: string;
  portfolio: string;
  enquireNow: string;
  language: string;
}

const links = [
  { href: "/", key: "home" as const },
  { href: "/properties", key: "properties" as const },
  { href: "/our-story", key: "ourStory" as const },
  { href: "/portfolio", key: "portfolio" as const },
] as const;

const locales = ["en", "sw"] as const;

function nextLocale(current: string): string {
  const idx = locales.indexOf(current as typeof locales[number]);
  return locales[(idx + 1) % locales.length];
}

export function Header({ t, locale: initialLocale = "en" }: { t: HeaderDict; locale?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [locale, setLocale] = useState(initialLocale);
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleLocale() {
    const next = nextLocale(locale);
    document.cookie = `locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = next;
    setLocale(next);
    router.refresh();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 w-full z-50 bg-surface-bright/95 backdrop-blur-md border-b-[0.5px] border-secondary/20 shadow-[0_4px_20px_rgba(212,119,60,0.08)]">
      <div className="container-main h-20 flex justify-between items-center">
        <Link href="/" className="font-h2 text-h2 text-primary no-underline" onClick={closeMenu}>
          Verdant Spaces
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, key }) => {
            const isActive = pathname === href || (href === "/properties" && pathname.startsWith("/properties"));
            return (
              <Link
                key={href}
                href={href}
                className={`font-h3 text-h3 text-sm tracking-tight transition-all duration-300 ease-in-out no-underline ${
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t[key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleLocale}
            className="hidden lg:block text-on-surface-variant font-h3 text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {t.language}
          </button>
          <Link
            href="/contact"
            className="hidden sm:inline-flex bg-primary text-on-primary px-6 py-2.5 rounded-xl font-label-caps text-label-caps no-underline hover:opacity-80 transition-all active:scale-95"
          >
            {t.enquireNow}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <CloseIcon size={24} weight="bold" /> : <List size={24} weight="bold" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-surface-bright border-t border-secondary/10 shadow-lg">
          <nav className="container-main py-6 flex flex-col gap-4">
            {links.map(({ href, key }) => {
              const isActive = pathname === href || (href === "/properties" && pathname.startsWith("/properties"));
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className={`font-h3 text-h3 text-sm tracking-tight no-underline py-2 ${
                    isActive
                      ? "text-primary border-l-2 border-primary pl-3"
                      : "text-on-surface-variant hover:text-primary pl-3"
                  }`}
                >
                  {t[key]}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="bg-primary text-on-primary text-center py-3 rounded-xl font-label-caps text-label-caps no-underline mt-2"
            >
              {t.enquireNow}
            </Link>
            <button
              onClick={() => { toggleLocale(); closeMenu(); }}
              className="text-on-surface-variant font-h3 text-sm py-2 text-center hover:text-primary transition-colors cursor-pointer"
            >
              {t.language}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
