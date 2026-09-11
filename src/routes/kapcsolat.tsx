import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHeading, PageShell } from "@/components/site/PageShell";
import { SITE } from "@/content/site";
import KapcsolatImg from "../assets/kapcsolat.avif";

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
      <div className="w-full bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 lg:grid-cols-[1.05fr_1.25fr]">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <img
              src={KapcsolatImg}
              alt="Budapesti ügyvédi iroda"
              className="w-full object-cover sm:h-72 lg:h-[28rem]"
            />
            <div className="space-y-5 p-6 text-sm">
              <div>
                <h2 className="text-xl font-semibold text-primary">Elérhetőségeim</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-medium text-primary">Iroda</p>
                  <p className="text-muted-foreground">{SITE.address}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">KASZ</p>
                  <p className="text-muted-foreground">{SITE.kasz}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-muted-foreground hover:underline"
                    onClick={(event) => {
                      event.preventDefault();
                      navigator.clipboard
                        .writeText(SITE.email)
                        .then(() => toast.success("Vágólapra másolva"))
                        .catch(() => toast.error("A másolás nem sikerült"));
                    }}
                  >
                    {SITE.email}
                  </a>
                </div>
                <div>
                  <p className="font-medium text-primary">Telefon</p>
                  <a href={SITE.phoneHref} className="text-muted-foreground hover:underline">
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:p-8">
            <div className="mb-6 rounded-xl border border-primary/10 bg-primary/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
                Vegye fel velem a kapcsolatot
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Írja le röviden ügyét, és hamarosan visszajelzek a legjobb megoldásról.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
