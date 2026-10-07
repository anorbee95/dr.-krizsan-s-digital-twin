import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { PageHeading, PageShell } from "@/components/site/PageShell";
import { PostCard } from "@/components/site/PostCard";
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
