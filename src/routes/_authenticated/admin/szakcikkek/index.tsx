import { Link, createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { deletePost, listAllPosts } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin/szakcikkek/")({
  component: AdminPosts,
});

type Post = {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
};

function AdminPosts() {
  const fetchAll = useServerFn(listAllPosts);
  const remove = useServerFn(deletePost);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-posts"],
    queryFn: () => fetchAll() as Promise<Post[]>,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => {
      toast.success("Szakcikk törölve.");
      queryClient.invalidateQueries({ queryKey: ["admin-posts"] });
    },
    onError: () => toast.error("A törlés nem sikerült."),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Tartalomkezelés
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-primary">Szakcikkek</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Kezeld a weboldalon megjelenő szakmai tartalmakat.
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/szakcikkek/uj">Új szakcikk</Link>
        </Button>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Betöltés…</p>}
      {error && (
        <p className="text-sm text-destructive">
          {error instanceof Error ? error.message : "Nem sikerült betölteni az adatokat."}
        </p>
      )}

      <div className="space-y-3">
        {(data ?? []).map((post) => (
          <div
            key={post.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div>
              <h2 className="font-semibold text-primary">{post.title}</h2>
              <p className="text-xs text-muted-foreground">
                /{post.slug} ·{" "}
                {post.published
                  ? `megjelent${post.published_at ? " – " + new Date(post.published_at).toLocaleDateString("hu-HU") : ""}`
                  : "vázlat"}
              </p>
            </div>
            <div className="flex gap-2">
              <Button asChild size="sm" variant="outline">
                <Link to="/admin/szakcikkek/$id" params={{ id: post.id }}>
                  Szerkesztés
                </Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (confirm("Biztosan törli ezt a cikket?")) deleteMutation.mutate(post.id);
                }}
              >
                Törlés
              </Button>
            </div>
          </div>
        ))}
        {!isLoading && (data ?? []).length === 0 && (
          <p className="text-sm text-muted-foreground">Még nincs egyetlen szakcikk sem.</p>
        )}
      </div>
    </div>
  );
}
