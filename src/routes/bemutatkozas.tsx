import { Link, createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { ABOUT_PARAGRAPHS } from "@/content/site";
import AboutImg from "../assets/about.jpg";

export const Route = createFileRoute("/bemutatkozas")({
  head: () => ({
    meta: [
      { title: "Rólam | dr. Krizsán Zoltán ügyvéd" },
      {
        name: "description",
        content:
          "dr. Krizsán Zoltán egyéni ügyvéd bemutatkozása: jogi diploma, gazdasági jogi szakjogász (LL.M.), biztosítási és polgári jogi gyakorlat.",
      },
      { property: "og:title", content: "Rólam | dr. Krizsán Zoltán ügyvéd" },
      {
        property: "og:description",
        content: "Szakmai út, tapasztalat és nyelvtudás – ismerje meg ügyvédjét.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeading
        title="Rólam"
        lead="Ügyvédként a felelősségem, hogy egyszerűen és érthetően, a kockázatokat is ismertetve találjunk megoldást az Ön jogi kérdésére."
      />
      <section className="w-full bg-white pb-12">
        <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-muted-foreground">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
            <Button asChild className="mt-4">
              <Link to="/kapcsolat">Konzultálni szeretnék!</Link>
            </Button>
          </div>
          <div className="aspect-[3/4] w-full rounded-xl border border-border bg-secondary">
            <img
              src={AboutImg}
              alt="dr. Krizsán Zoltán ügyvéd"
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </section>
      </section>
    </PageShell>
  );
}
