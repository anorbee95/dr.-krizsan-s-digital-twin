import { Mail, MapPin, Phone } from "lucide-react";

import { SITE } from "@/content/site";
import { useT } from "@/i18n";
import { LocalizedLink } from "@/i18n/LocalizedLink";

export function Footer() {
  const t = useT();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-14">
        <p className="text-xs leading-relaxed text-primary-foreground/70">{t.footer.disclaimer}</p>
        <p className="text-xs leading-relaxed text-primary-foreground/70">
          {t.footer.chamberBefore.replace("{kasz}", SITE.kasz)}{" "}
          <a
            href="https://www.magyarugyvedikamara.hu"
            className="text-accent underline"
            target="_blank"
            rel="noreferrer"
          >
            www.magyarugyvedikamara.hu
          </a>
          {t.footer.chamberAfter.startsWith(".") ? "" : " "}
          {t.footer.chamberAfter}
        </p>

        <div className="flex flex-col md:grid gap-6 border-t border-primary-foreground/15 pt-8 text-sm md:grid-cols-3">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 text-accent" />
            {SITE.address}
          </p>
          <p className="flex items-start md:m-auto gap-2">
            <Mail className="mt-0.5 h-4 w-4 text-accent" />
            <a href={`mailto:${SITE.email}`} className="hover:underline">
              {SITE.email}
            </a>
          </p>
          <p className="flex items-start md:ml-auto gap-2">
            <Phone className="mt-0.5 h-4 w-4 text-accent" />
            <a href={SITE.phoneHref} className="hover:underline">
              {SITE.phone}
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <LocalizedLink to="/adatkezelesi-szabalyzat" className="text-accent hover:underline">
            {t.footer.privacy}
          </LocalizedLink>
          <span>{t.footer.consultation}</span>
          <span>
            {new Date().getFullYear()} {t.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
