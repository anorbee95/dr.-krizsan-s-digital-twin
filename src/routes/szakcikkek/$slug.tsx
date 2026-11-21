import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { SITE } from "@/content/site";
import { getPublishedPost } from "@/lib/blog.functions";
import BlogFooter from "../../assets/blog-footer.avif";

const ARTICLE_DISCLAIMER =
  "Jelen szakmai cikk csupán tájékoztató jellegű, amely nem minősül jogi tanácsadásnak. Kérem mindig vegye figyelembe a megjelenési dátumot, mivel a jogszabály változhat, és a cikkben szereplő információ idővel elavulhat. Naprakész jogi tanácsért konzultáljon velem az alábbi elérhetőségeken:";

function toHtml(value: string) {
  if (/<\/?[a-z][\s\S]*>/i.test(value)) return value;
  return value
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>")}</p>`)
    .join("");
}

export const Route = createFileRoute("/szakcikkek/$slug")({
  loader: async ({ params }) => {
    const post = await getPublishedPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Szakcikk"} | dr. Krizsán Zoltán ügyvéd` },
      {
        name: "description",
        content: loaderData?.excerpt ?? "Jogi szakcikk dr. Krizsán Zoltán ügyvédtől.",
      },
      { property: "og:title", content: loaderData?.title ?? "Szakcikk" },
      {
        property: "og:description",
        content: loaderData?.excerpt ?? "Jogi szakcikk dr. Krizsán Zoltán ügyvédtől.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Post,
  errorComponent: () => (
    <PageShell plain>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-primary">A cikk nem tölthető be</h1>
        <Link to="/szakcikkek" className="mt-4 inline-block text-accent underline">
          Vissza a szakcikkekhez
        </Link>
      </div>
    </PageShell>
  ),
  notFoundComponent: () => (
    <PageShell plain>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-primary">Nincs ilyen szakcikk</h1>
        <Link to="/szakcikkek" className="mt-4 inline-block text-accent underline">
          Vissza a szakcikkekhez
        </Link>
      </div>
    </PageShell>
  ),
});

function Post() {
  const post = Route.useLoaderData();

  return (
    <PageShell>
      <section
        className="relative overflow-hidden py-16 text-primary-foreground"
        style={{
          backgroundImage: "linear-gradient(rgba(21, 58, 132, 0.28), rgba(21, 58, 132, 0.28))",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto max-w-3xl px-4">
          <Link to="/szakcikkek" className="text-sm text-primary-foreground/80 hover:underline">
            ← Vissza a szakcikkekhez
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-accent sm:text-4xl">{post.title}</h1>
          {post.published_at && (
            <p className="mt-2 text-sm text-primary-foreground/80">
              {new Date(post.published_at).toLocaleDateString("hu-HU")}
            </p>
          )}
        </div>
      </section>
      <div className="bg-background">
        <article className="mx-auto max-w-3xl px-4 py-20">
          {post.cover_image_url && (
            <img
              src={post.cover_image_url}
              alt={post.title}
              className="mt-8 w-full rounded-xl object-cover"
            />
          )}
          <div
            className="article-content mt-10"
            dangerouslySetInnerHTML={{ __html: toHtml(post.content ?? "") }}
          />
          <aside className="mt-16 rounded-2xl border border-border bg-secondary p-6 sm:p-8">
            <p className="text-sm italic leading-relaxed text-muted-foreground">
              {ARTICLE_DISCLAIMER}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-primary">
              <a href={`mailto:${SITE.email}`} className="hover:text-accent">
                {SITE.email}
              </a>
              <a href={SITE.phoneHref} className="hover:text-accent">
                {SITE.phone}
              </a>
            </div>
            <img
              src={BlogFooter}
              alt="dr. Krizsán Zoltán ügyvéd"
              className="mt-6 w-full rounded-xl object-cover"
            />
          </aside>
        </article>
      </div>
    </PageShell>
  );
}
