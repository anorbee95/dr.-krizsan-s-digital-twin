import { toast } from "sonner";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHeading, PageShell } from "@/components/site/PageShell";
import { PostCard } from "@/components/site/PostCard";
import { AREA_ICONS } from "@/components/site/areaIcons";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { useLocale, useT } from "@/i18n";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import AboutImg from "../../assets/about.jpg";
import KapcsolatImg from "../../assets/kapcsolat.avif";

export function AboutPage() {
  const t = useT();
  return (
    <PageShell>
      <PageHeading title={t.nav.about} lead={t.about.lead} />
      <section className="w-full bg-white pb-12">
        <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
            <Button asChild className="mt-4">
              <LocalizedLink to="/kapcsolat">{t.common.consult}</LocalizedLink>
            </Button>
          </div>
          <div className="aspect-[3/4] w-full rounded-xl border border-border bg-secondary">
            <img
              src={AboutImg}
              alt={t.common.logoAlt}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </section>
      </section>
    </PageShell>
  );
}

export function AreasPage() {
  const t = useT();
  return (
    <PageShell>
      <PageHeading title={t.nav.areas} lead={t.areasPage.lead} />
      <div className="mx-auto w-full bg-secondary py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4">
          {t.areaDetails.map((area) => (
            <section
              key={area.id}
              id={area.id}
              className="scroll-mt-24 flex items-start gap-5 rounded-xl border border-border/80 bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:gap-8 sm:p-8"
            >
              <img
                src={AREA_ICONS[area.id]}
                alt=""
                aria-hidden="true"
                className="hidden h-24 w-24 shrink-0 object-contain xl:block"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <img
                    src={AREA_ICONS[area.id]}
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
              <LocalizedLink to="/kapcsolat">{t.common.consult}</LocalizedLink>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export function ContactPage() {
  const t = useT();
  return (
    <PageShell>
      <PageHeading title={t.nav.contact} lead={t.contact.lead} />
      <div className="w-full bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 lg:grid-cols-[1.05fr_1.25fr]">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <img
              src={KapcsolatImg}
              alt={t.contact.imgAlt}
              className="w-full object-cover sm:h-72 lg:h-[28rem]"
            />
            <div className="space-y-5 p-6 text-sm">
              <h2 className="text-xl font-semibold text-primary">{t.contact.details}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-medium text-primary">{t.common.office}</p>
                  <p className="text-muted-foreground">{SITE.address}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">{t.common.kasz}</p>
                  <p className="text-muted-foreground">{SITE.kasz}</p>
                </div>
                <div>
                  <p className="font-medium text-primary">{t.common.email}</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-muted-foreground hover:underline"
                    onClick={(event) => {
                      event.preventDefault();
                      navigator.clipboard
                        .writeText(SITE.email)
                        .then(() => toast.success(t.contact.copied))
                        .catch(() => toast.error(t.contact.copyFailed));
                    }}
                  >
                    {SITE.email}
                  </a>
                </div>
                <div>
                  <p className="font-medium text-primary">{t.common.phone}</p>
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
                {t.contact.ctaKicker}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{t.contact.ctaLead}</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </PageShell>
  );
}

type Post = Parameters<typeof PostCard>[0]["post"];

export function PostsPage({ posts }: { posts: Post[] }) {
  const t = useT();
  const locale = useLocale();
  return (
    <PageShell>
      <PageHeading title={t.nav.posts} lead={t.posts.lead} />
      <div className="mx-auto w-full bg-white pb-20">
        <div className="mx-auto max-w-5xl px-4 py-20">
          {locale !== "hu" && (
            <p className="mb-8 rounded-xl border border-border bg-secondary p-4 text-sm text-muted-foreground">
              {t.posts.onlyHungarian}
            </p>
          )}
          {posts.length === 0 ? (
            <p className="text-muted-foreground">{t.posts.empty}</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {posts.map((post, i) => (
                <PostCard key={post.id} post={post} featured={i === 0 && posts.length > 2} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

export function PrivacyPage() {
  const t = useT();
  const locale = useLocale();
  const notice =
    locale === "en"
      ? "The English translation of this privacy policy is being prepared. In the meantime, the Hungarian text below is authoritative."
      : locale === "de"
        ? "Die deutsche Übersetzung dieser Datenschutzerklärung wird vorbereitet. In der Zwischenzeit ist der nachstehende ungarische Text maßgeblich."
        : null;
  return (
    <PageShell>
      <PageHeading title={t.footer.privacy} />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-20 text-sm leading-relaxed text-muted-foreground">
        {notice && (
          <p className="rounded-xl border border-border bg-secondary p-4 text-xs text-foreground">
            {notice}
          </p>
        )}
        {t.privacy.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </PageShell>
  );
}
