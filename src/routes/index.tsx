import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { ArrowRight, Check } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { HOME_INTRO, PRACTICE_AREAS, SITE } from "@/content/site";
import { listPublishedPosts } from "@/lib/blog.functions";
import BG from "../assets/bg.avif";
import Krizsan from "../assets/krizsan.avif";
import SzerzodesekIcon from "../assets/svg/szerzodesek.svg";
import IngatlanIcon from "../assets/svg/ingatlan.svg";
import GazdasagiIcon from "../assets/svg/gazdasagi.svg";
import BiztositasIcon from "../assets/svg/biztositas.svg";
import KozlekedesIcon from "../assets/svg/kozlekedes.svg";
import MunkaIcon from "../assets/svg/munka.svg";
import PerkepviseletIcon from "../assets/svg/perkepviselet.svg";
import KoveteleskezelesIcon from "../assets/svg/koveteleskezeles.svg";
import KarteritesIcon from "../assets/svg/karterites.svg";

const postsQuery = queryOptions({
  queryKey: ["published-posts"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => ({
    meta: [
      { title: "dr. Krizsán Zoltán ügyvéd | Budapesti ügyvédi iroda" },
      {
        name: "description",
        content:
          "Elhivatottság, szakértelem, eredmény – dr. Krizsán Zoltán egyéni ügyvéd Budapesten. Szerződések, ingatlanjog, biztosítási és közlekedési jog, perképviselet.",
      },
      { property: "og:title", content: "dr. Krizsán Zoltán ügyvéd | Budapest" },
      {
        property: "og:description",
        content:
          "Az Ön jogi partnere a biztos döntésekhez. Jogi tanácsadás és képviselet magánszemélyeknek és vállalkozásoknak.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const VALUES = [
  "Elhivatottság – minden ügyet sajátomként kezelek",
  "Szakértelem – naprakész jogi tudás és gyakorlat",
  "Eredményorientáltság – célom az Ön érdekeinek érvényesítése",
  "Érthetőség – jogi szakzsargon helyett világos válaszok",
];

const PRACTICE_AREA_ICONS: Record<string, string> = {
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

const PRACTICE_AREA_ANCHORS: Record<string, string> = {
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

function Home() {
  const { data: posts } = useSuspenseQuery(postsQuery);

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
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Elhivatottság, szakértelem, eredmény
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-accent sm:text-5xl">
              Az Ön jogi partnere a biztos döntésekhez
            </h1>
            <p className="mt-6 max-w-xl text-primary-foreground/85">
              dr. Krizsán Zoltán egyéni ügyvéd – jogi tanácsadás és képviselet magánszemélyeknek és
              vállalkozásoknak, Budapesten és az ország egész területén.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link to="/kapcsolat">
                  Konzultálni szeretnék! <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Link to="/szakteruletek">Szakterületeim</Link>
              </Button>
            </div>
          </div>
          <div className="aspect-[4/5] w-full max-w-sm justify-self-center rounded-xl border border-accent/30 bg-primary-foreground/5">
            <img
              src={Krizsan}
              alt="dr. Krizsán Zoltán ügyvéd"
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold text-primary">Üdvözlöm Önt!</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            {HOME_INTRO.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {VALUES.map((value) => (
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
          <h2 className="text-3xl font-semibold text-primary">Szakterületeim</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Az alábbi jogterületeken állok magánszemély és vállalati ügyfeleim rendelkezésére.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => (
              <Link
                key={area.title}
                to="/szakteruletek"
                hash={PRACTICE_AREA_ANCHORS[area.title] ?? ""}
                className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={PRACTICE_AREA_ICONS[area.title]}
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
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="outline">
              <Link to="/szakteruletek">Részletes bemutatás</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-semibold text-primary">Legfrissebb szakcikkek</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-muted-foreground">
            Hamarosan új szakcikkekkel jelentkezem ezen az oldalon.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to="/szakcikkek/$slug"
                params={{ slug: post.slug }}
                className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-primary">{post.title}</h3>
                {post.excerpt && (
                  <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-primary">Kapcsolatfelvétel</h2>
            <p className="mt-4 text-muted-foreground">
              Írja le röviden jogi kérdését, és hamarosan válaszolok. Személyes konzultáció előre
              egyeztetett időpont alapján.
            </p>
            <dl className="mt-8 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-primary">Iroda</dt>
                <dd className="text-muted-foreground">{SITE.address}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">Email</dt>
                <dd className="text-muted-foreground">{SITE.email}</dd>
              </div>
              <div>
                <dt className="font-medium text-primary">Telefon</dt>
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
