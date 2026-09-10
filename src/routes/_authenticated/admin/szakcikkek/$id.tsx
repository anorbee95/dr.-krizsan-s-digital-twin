import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { PostEditor } from "@/components/site/PostEditor";
import { getPostById } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin/szakcikkek/$id")({
  component: EditPost,
});

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  content: string;
  published: boolean;
  published_at: string | null;
};

function EditPost() {
  const { id } = Route.useParams();
  const fetchPost = useServerFn(getPostById);

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-post", id],
    queryFn: () => fetchPost({ data: { id } }) as Promise<Post | null>,
  });

  if (isLoading) return <p className="text-sm text-muted-foreground">Betöltés…</p>;
  if (error)
    return (
      <p className="text-sm text-destructive">
        {error instanceof Error ? error.message : "Nem sikerült betölteni a cikket."}
      </p>
    );
  if (!data) return <p className="text-sm text-muted-foreground">Nincs ilyen szakcikk.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-primary">Szakcikk szerkesztése</h1>
      <PostEditor
        initial={{
          id: data.id,
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt ?? "",
          cover_image_url: data.cover_image_url ?? "",
          content: data.content ?? "",
          published: data.published,
          published_at: data.published_at ? data.published_at.slice(0, 10) : "",
        }}
      />
    </div>
  );
}
