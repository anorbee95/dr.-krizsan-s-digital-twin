import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "../../assets/logo.avif";

import { NAV, SITE } from "@/content/site";

export function Header() {
  const location = useLocation();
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
        <Link to="/" className="flex h-full items-center" onClick={() => setOpen(false)}>
          <img
            src={Logo}
            alt="dr. Krizsán Zoltán ügyvéd"
            className="h-full w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-accent transition-opacity hover:opacity-70 [&.active]:underline [&.active]:underline-offset-8"
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-accent"
          aria-label="Menü"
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
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block border-b border-primary-foreground/10 py-3 text-accent"
            >
              {item.label}
            </Link>
          ))}
          <a href={SITE.phoneHref} className="block py-3 text-primary-foreground/80">
            {SITE.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
