import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { localePath, useLocale } from "./index";

type BasePath =
  | "/"
  | "/bemutatkozas"
  | "/szakteruletek"
  | "/szakcikkek"
  | "/kapcsolat"
  | "/adatkezelesi-szabalyzat";

/** Link to a page in the visitor's current language. `to` is the Hungarian base path. */
export function LocalizedLink({
  to,
  hash,
  className,
  onClick,
  exact,
  children,
}: {
  to: BasePath;
  hash?: string;
  className?: string;
  onClick?: () => void;
  exact?: boolean;
  children: ReactNode;
}) {
  const locale = useLocale();
  const href = localePath(locale, to);
  return (
    <Link
      // Locale-prefixed paths are built dynamically; all of them exist as route files.
      to={href as "/"}
      {...(hash ? { hash } : {})}
      className={className}
      onClick={onClick}
      activeOptions={{ exact: exact ?? to === "/" }}
    >
      {children}
    </Link>
  );
}
