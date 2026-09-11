import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { DISCLAIMER, SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-14">
        <p className="text-xs leading-relaxed text-primary-foreground/70">{DISCLAIMER}</p>
        <p className="text-xs leading-relaxed text-primary-foreground/70">
          Ezt a honlapot a Budapesti Ügyvédi Kamarába bejegyzett, {SITE.kasz} Kamarai Azonosító Szám
          (KASZ) alatt nyilvántartott dr. Krizsán Zoltán egyéni ügyvéd tartja fenn az ügyvédekre
          vonatkozó jogszabályok és belső szabályzatok szerint, amelyek az ügyféljogokra vonatkozó
          tájékoztatással együtt a{" "}
          <a
            href="https://www.magyarugyvedikamara.hu"
            className="text-accent underline"
            target="_blank"
            rel="noreferrer"
          >
            www.magyarugyvedikamara.hu
          </a>{" "}
          honlapon elérhetők.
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
          <Link to="/adatkezelesi-szabalyzat" className="text-accent hover:underline">
            Adatkezelési szabályzat
          </Link>
          <span>Személyes konzultáció előre egyeztetett időpont alapján.</span>
          <span>
            {new Date().getFullYear()} © dr. Krizsán Zoltán ügyvéd. Minden jog fenntartva!
          </span>
        </div>
      </div>
    </footer>
  );
}
