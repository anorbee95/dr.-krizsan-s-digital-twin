import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHeading, PageShell } from "@/components/site/PageShell";
import { SITE } from "@/content/site";

export const Route = createFileRoute("/kapcsolat")({
  head: () => ({
    meta: [
      { title: "Kapcsolat | dr. Krizsán Zoltán ügyvéd" },
      {
        name: "description",
        content:
          "Vegye fel velem a kapcsolatot: 1061 Budapest, Andrássy út 5. II/5., office@drkrizsan.com, +36 30 724 0904.",
      },
      { property: "og:title", content: "Kapcsolat | dr. Krizsán Zoltán ügyvéd" },
      {
        property: "og:description",
        content: "Írja le röviden jogi kérdését, és hamarosan válaszolok.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell>
      <PageHeading
        title="Kapcsolat"
        lead="Személyes konzultáció előre egyeztetett időpont alapján, budapesti irodámban."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2">
        <div className="space-y-6 text-sm">
          <div>
            <h2 className="text-xl font-semibold text-primary">Elérhetőségeim</h2>
          </div>
          <div>
            <p className="font-medium text-primary">Iroda</p>
            <p className="text-muted-foreground">{SITE.address}</p>
          </div>
          <div>
            <p className="font-medium text-primary">Email</p>
            <a href={`mailto:${SITE.email}`} className="text-muted-foreground hover:underline">
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="font-medium text-primary">Telefon</p>
            <a href={SITE.phoneHref} className="text-muted-foreground hover:underline">
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="font-medium text-primary">KASZ</p>
            <p className="text-muted-foreground">{SITE.kasz}</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <ContactForm />
        </div>
      </div>
    </PageShell>
  );
}
