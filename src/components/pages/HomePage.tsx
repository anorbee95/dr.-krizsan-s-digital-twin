import { ArrowRight, Check } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PostCard } from "@/components/site/PostCard";
import { PageShell } from "@/components/site/PageShell";
import { AREA_ICONS } from "@/components/site/areaIcons";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { useLocale, useT } from "@/i18n";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import Krizsan from "../../assets/krizsan.avif";

type Post = Parameters<typeof PostCard>[0]["post"];

export function HomePage({ posts }: { posts: Post[] }) {
  const t = useT();
  const locale = useLocale();

  return (
    <PageShell>
      <section
        className="relative overflow-hidden bg-transparent text-primary-foreground"
        style={{
          backgroundImage: `linear-gradient(rgba(21, 58, 132, 0.28), rgba(21, 58, 132, 0.28))`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:py-24 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">{t.home.kicker}</p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-accent sm:text-5xl">
              {t.home.h1}
            </h1>
            <p className="mt-6 max-w-xl text-primary-foreground/85">{t.home.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <LocalizedLink to="/kapcsolat">
                  {t.common.consult} <ArrowRight className="ml-2 h-4 w-4" />
                </LocalizedLink>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              >
                <LocalizedLink to="/szakteruletek">{t.nav.areas}</LocalizedLink>
              </Button>
            </div>
          </div>
          <div className="aspect-[4/5] w-full max-w-sm justify-self-center rounded-xl border border-accent/30 bg-primary-foreground/5">
            <img
              src={Krizsan}
              alt={t.common.logoAlt}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold text-primary">{t.home.welcome}</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            {t.home.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {t.home.values.map((value) => (
              <li key={value} className="flex items-start gap-3 text-sm text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold text-primary">{t.nav.areas}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t.home.areasLead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.practiceAreas.map((area) => (
              <LocalizedLink
                key={area.id}
                to="/szakteruletek"
                hash={area.id}
                className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={AREA_ICONS[area.id]}
                    alt=""
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 object-contain"
                  />
                  <h3 className="text-lg font-semibold text-primary">{area.title}</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {area.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent">§</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </LocalizedLink>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="outline">
              <LocalizedLink to="/szakteruletek">{t.home.areasMore}</LocalizedLink>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-semibold text-accent">{t.home.postsTitle}</h2>
        {locale !== "hu" && posts.length > 0 && (
          <p className="mt-3 text-sm text-primary-foreground/80">{t.posts.onlyHungarian}</p>
        )}
        {posts.length === 0 ? (
          <p className="mt-4 text-muted-foreground">{t.home.postsEmpty}</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-primary">{t.home.contactTitle}</h2>
            <p className="mt-4 text-muted-foreground">{t.home.contactLead}</p>
            <dl className="mt-8 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-primary">{t.common.office}</dt>
                <dd className="text-muted-foreground">{SITE.address}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">{t.common.email}</dt>
                <dd className="text-muted-foreground">{SITE.email}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">{t.common.phone}</dt>
                <dd className="text-muted-foreground">{SITE.phone}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
