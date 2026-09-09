import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { NAV, SITE } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
          <span className="font-semibold tracking-wide text-accent">dr. Krizsán Zoltán</span>
          <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
            egyéni ügyvéd
          </span>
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
        <nav className="border-t border-primary-foreground/10 bg-primary px-4 pb-4 md:hidden">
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
