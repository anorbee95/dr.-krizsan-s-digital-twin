import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement } from "react";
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

function FlagHU() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <rect width="24" height="16" y="0" fill="#CD2A3E" clipPath="inset(0 0 66.67% 0)" />
      <rect width="24" height="16" y="10.667" fill="#436F4D" />
    </svg>
  );
}

function FlagEN() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5.2" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

function FlagDE() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="24" height="16" fill="#FFCE00" />
      <rect width="24" height="16" fill="#000" clipPath="inset(0 0 66.67% 0)" />
      <rect width="24" height="16" y="5.333" fill="#DD0000" clipPath="inset(0 0 33.34% 0)" />
    </svg>
  );
}

const LOCALE_FLAGS: Record<(typeof LOCALES)[number], () => ReactElement> = {
  hu: FlagHU,
  en: FlagEN,
  de: FlagDE,
};

function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const location = useLocation();
  const current = useLocale();
  const t = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  let base = basePath(location.pathname);
  // Articles exist only in Hungarian; switch to the article list in other languages.
  if (base.startsWith("/szakcikkek/")) base = "/szakcikkek";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const CurrentFlag = LOCALE_FLAGS[current];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={t.common.language}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded p-1.5 transition-colors hover:bg-primary-foreground/10"
      >
        <CurrentFlag />
        <ChevronDown
          className={`h-3.5 w-3.5 text-accent transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={t.common.language}
          className="absolute right-0 top-full z-50 mt-1 flex flex-col gap-0.5 rounded-md border border-primary-foreground/10 bg-primary p-1.5 shadow-lg"
        >
          {LOCALES.map((l) => {
            const Flag = LOCALE_FLAGS[l];
            return (
              <Link
                key={l}
                to={localePath(l, base) as "/"}
                hrefLang={l}
                role="option"
                aria-selected={l === current}
                onClick={() => {
                  setOpen(false);
                  onSelect?.();
                }}
                className={[
                  "flex items-center justify-center rounded px-2 py-1.5 transition-colors",
                  l === current
                    ? "bg-accent/20 ring-1 ring-accent"
                    : "hover:bg-primary-foreground/10",
                ].join(" ")}
              >
                <Flag />
              </Link>
            );
          })}
        </div>
      )}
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
