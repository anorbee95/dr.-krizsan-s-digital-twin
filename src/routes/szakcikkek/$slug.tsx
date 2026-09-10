import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { getPublishedPost } from "@/lib/blog.functions";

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
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-primary">A cikk nem tölthető be</h1>
        <Link to="/szakcikkek" className="mt-4 inline-block text-accent underline">
          Vissza a szakcikkekhez
        </Link>
      </div>
    </PageShell>
  ),
  notFoundComponent: () => (
    <PageShell>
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
      <article className="mx-auto max-w-3xl px-4 py-20">
        <Link to="/szakcikkek" className="text-sm text-muted-foreground hover:underline">
          ← Vissza a szakcikkekhez
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">{post.title}</h1>
        {post.published_at && (
          <p className="mt-2 text-sm text-muted-foreground">
            {new Date(post.published_at).toLocaleDateString("hu-HU")}
          </p>
        )}
        {post.cover_image_url && (
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="mt-8 w-full rounded-xl object-cover"
          />
        )}
        <div className="mt-8 space-y-4 whitespace-pre-wrap text-muted-foreground">
          {post.content}
        </div>
      </article>
    </PageShell>
  );
}
