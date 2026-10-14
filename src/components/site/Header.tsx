import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "../../assets/logo.avif";

import { SITE } from "@/content/site";
import { LOCALES, basePath, localePath, useLocale, useT } from "@/i18n";
import { LocalizedLink } from "@/i18n/LocalizedLink";

const NAV_PATHS = [
  { to: "/", key: "home" },
  { to: "/bemutatkozas", key: "about" },
  { to: "/szakteruletek", key: "areas" },
  { to: "/szakcikkek", key: "posts" },
  { to: "/kapcsolat", key: "contact" },
] as const;

function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const location = useLocation();
  const current = useLocale();
  const t = useT();
  let base = basePath(location.pathname);
  // Articles exist only in Hungarian; switch to the article list in other languages.
  if (base.startsWith("/szakcikkek/")) base = "/szakcikkek";
  return (
    <div className="flex items-center gap-1 text-xs" aria-label={t.common.language}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          to={localePath(l, base) as "/"}
          onClick={onSelect}
          hrefLang={l}
          className={[
            "rounded px-2 py-1 font-semibold uppercase transition-colors",
            l === current ? "bg-accent text-accent-foreground" : "text-accent hover:opacity-70",
          ].join(" ")}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export function Header() {
  const location = useLocation();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasTransparentHeader = !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <header
      className={[
        "sticky top-0 z-50 text-primary-foreground transition-all duration-200",
        hasTransparentHeader
          ? "bg-[rgba(21,58,132,0.35)] shadow-sm backdrop-blur-[2px]"
          : "bg-primary",
      ].join(" ")}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <LocalizedLink to="/" className="flex h-full items-center" onClick={() => setOpen(false)}>
          <img src={Logo} alt={t.common.logoAlt} className="h-full w-auto object-contain" />
        </LocalizedLink>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_PATHS.map((item) => (
            <LocalizedLink
              key={item.to}
              to={item.to}
              className="text-sm text-accent transition-opacity hover:opacity-70 [&.active]:underline [&.active]:underline-offset-8"
            >
              {t.nav[item.key]}
            </LocalizedLink>
          ))}
          <LanguageSwitcher />
        </nav>

        <button
          type="button"
          className="md:hidden text-accent"
          aria-label={t.common.menu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          className={[
            "border-t border-primary-foreground/10 px-4 pb-4 md:hidden",
            hasTransparentHeader ? "bg-[rgba(21,58,132,0.35)]" : "bg-primary",
          ].join(" ")}
        >
          {NAV_PATHS.map((item) => (
            <LocalizedLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block border-b border-primary-foreground/10 py-3 text-accent"
            >
              {t.nav[item.key]}
            </LocalizedLink>
          ))}
          <div className="flex items-center justify-between py-3">
            <a href={SITE.phoneHref} className="text-primary-foreground/80">
              {SITE.phone}
            </a>
            <LanguageSwitcher onSelect={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
