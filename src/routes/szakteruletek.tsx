import { Link, createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { AREA_DETAILS } from "@/content/site";
import SzerzodesekIcon from "../assets/svg/szerzodesek.svg";
import IngatlanIcon from "../assets/svg/ingatlan.svg";
import GazdasagiIcon from "../assets/svg/gazdasagi.svg";
import BiztositasIcon from "../assets/svg/biztositas.svg";
import KozlekedesIcon from "../assets/svg/kozlekedes.svg";
import MunkaIcon from "../assets/svg/munka.svg";
import PerkepviseletIcon from "../assets/svg/perkepviselet.svg";
import KoveteleskezelesIcon from "../assets/svg/koveteleskezeles.svg";
import KarteritesIcon from "../assets/svg/karterites.svg";

export const Route = createFileRoute("/szakteruletek")({
  head: () => ({
    meta: [
      { title: "Szakterületeim | dr. Krizsán Zoltán ügyvéd" },
      {
        name: "description",
        content:
          "Szerződések joga, ingatlanjog, cégjog, munkajog, közlekedési és biztosítási jog, kártérítés, követeléskezelés és perképviselet Budapesten.",
      },
      { property: "og:title", content: "Szakterületeim | dr. Krizsán Zoltán ügyvéd" },
      {
        property: "og:description",
        content: "Részletes bemutatás azokról a jogterületekről, amelyeken segíteni tudok.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Areas,
});

const AREA_ICONS: Record<string, string> = {
  "Szerződések joga": SzerzodesekIcon,
  Ingatlanjog: IngatlanIcon,
  "Biztosítási jog": BiztositasIcon,
  "Közlekedési jog (gépjárműjogviták)": KozlekedesIcon,
  "Gazdasági- és társasági jog (cégjog)": GazdasagiIcon,
  Munkajog: MunkaIcon,
  Perképviselet: PerkepviseletIcon,
  Követeléskezelés: KoveteleskezelesIcon,
  Kártérítés: KarteritesIcon,
};

const AREA_ANCHORS: Record<string, string> = {
  "Szerződések joga": "szerzodesek-joga",
  Ingatlanjog: "ingatlanjog",
  "Biztosítási jog": "biztositasi-jog",
  "Közlekedési jog (gépjárműjogviták)": "kozlekedesi-jog",
  "Gazdasági- és társasági jog (cégjog)": "gazdasagi-es-tarsasagi-jog",
  Munkajog: "munkajog",
  Perképviselet: "perkepviselet",
  Követeléskezelés: "koveteleskezeles",
  Kártérítés: "karterites",
};

function Areas() {
  return (
    <PageShell>
      <PageHeading
        title="Szakterületeim"
        lead="Magánszemélyeknek és vállalkozásoknak egyaránt nyújtok jogi tanácsadást és képviseletet."
      />
      <div className="mx-auto w-full bg-secondary py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4">
          {AREA_DETAILS.map((area) => (
            <section
              key={area.title}
              id={AREA_ANCHORS[area.title]}
              className="scroll-mt-24 flex items-start gap-5 rounded-xl border border-border/80 bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:gap-8 sm:p-8"
            >
              <img
                src={AREA_ICONS[area.title]}
                alt=""
                aria-hidden="true"
                className="hidden h-24 w-24 shrink-0 object-contain xl:block"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <img
                    src={AREA_ICONS[area.title]}
                    alt=""
                    aria-hidden="true"
                    className="h-10 w-10 shrink-0 object-contain xl:hidden"
                  />
                  <h2 className="text-2xl font-semibold text-primary">{area.title}</h2>
                </div>
                <div className="mt-5 space-y-4 text-muted-foreground">
                  {area.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                  ))}
                  {area.bullets && (
                    <ul className="space-y-2">
                      {area.bullets.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">§</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {area.closing && <p>{area.closing}</p>}
                </div>
              </div>
            </section>
          ))}
          <div className="pt-2">
            <Button asChild size="lg">
              <Link to="/kapcsolat">Konzultálni szeretnék!</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
