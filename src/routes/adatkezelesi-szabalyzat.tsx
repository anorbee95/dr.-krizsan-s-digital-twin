import { createFileRoute } from "@tanstack/react-router";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { privacyParagraphs } from "@/content/privacy";

export const Route = createFileRoute("/adatkezelesi-szabalyzat")({
  head: () => ({
    meta: [
      { title: "Adatkezelési szabályzat | dr. Krizsán Zoltán ügyvéd" },
      {
        name: "description",
        content:
          "A drkrizsan.com honlap adatkezelési tájékoztatója: kezelt adatok köre, célja, jogalapja és az érintettek jogai.",
      },
      { property: "og:title", content: "Adatkezelési szabályzat" },
      {
        property: "og:description",
        content: "Adatkezelési tájékoztató dr. Krizsán Zoltán egyéni ügyvéd honlapjához.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <PageShell>
      <PageHeading title="Adatkezelési szabályzat" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-20 text-sm leading-relaxed text-muted-foreground">
        {privacyParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </PageShell>
  );
}
