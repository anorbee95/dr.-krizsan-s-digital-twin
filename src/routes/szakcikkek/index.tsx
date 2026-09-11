import { Link, createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { listPublishedPosts } from "@/lib/blog.functions";

const postsQuery = queryOptions({
  queryKey: ["published-posts"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/szakcikkek/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => ({
    meta: [
      { title: "Szakcikkek | dr. Krizsán Zoltán ügyvéd" },
      {
        name: "description",
        content:
          "Közérthető jogi szakcikkek: közlekedési jog, ingatlanjog, biztosítási jog, munkajog és kártérítés dr. Krizsán Zoltán ügyvédtől.",
      },
      { property: "og:title", content: "Szakcikkek | dr. Krizsán Zoltán ügyvéd" },
      {
        property: "og:description",
        content: "Jogi témájú írások közérthető megfogalmazásban.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Posts,
});

function Posts() {
  const { data: posts } = useSuspenseQuery(postsQuery);

  return (
    <PageShell>
      <PageHeading
        title="Szakcikkek"
        lead="Jogi kérdések közérthetően – aktuális témák a praxisomból."
      />
      <div className="mx-auto w-full bg-white pb-20">
        <div className="mx-auto max-w-5xl px-4 py-20">
          {posts.length === 0 ? (
            <p className="text-muted-foreground">
              Jelenleg nincs megjelent szakcikk. Hamarosan új írásokkal jelentkezem.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  to="/szakcikkek/$slug"
                  params={{ slug: post.slug }}
                  className="overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
                >
                  {post.cover_image_url ? (
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-48 w-full bg-secondary" />
                  )}
                  <div className="p-6">
                    <h2 className="text-lg font-semibold text-primary">{post.title}</h2>
                    {post.published_at && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(post.published_at).toLocaleDateString("hu-HU")}
                      </p>
                    )}
                    {post.excerpt && (
                      <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
