import { Link, createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { AREA_DETAILS } from "@/content/site";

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

function Areas() {
  return (
    <PageShell>
      <PageHeading
        title="Szakterületeim"
        lead="Magánszemélyeknek és vállalkozásoknak egyaránt nyújtok jogi tanácsadást és képviseletet."
      />
      <div className="mx-auto w-full bg-white">
        <div className="mx-auto max-w-4xl space-y-14 px-4 py-20">
          {AREA_DETAILS.map((area) => (
            <section key={area.title}>
              <h2 className="text-2xl font-semibold text-primary">{area.title}</h2>
              <div className="mt-4 space-y-4 text-muted-foreground">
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
            </section>
          ))}
          <Button asChild size="lg">
            <Link to="/kapcsolat">Konzultálni szeretnék!</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
