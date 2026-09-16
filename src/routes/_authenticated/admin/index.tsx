import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteSubmission, listSubmissions, updateSubmissionStatus } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: Submissions,
});

type Submission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string | null;
  message: string;
  status: string;
  created_at: string;
};

function Submissions() {
  const fetchAll = useServerFn(listSubmissions);
  const setStatus = useServerFn(updateSubmissionStatus);
  const remove = useServerFn(deleteSubmission);
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-submissions"],
    queryFn: () => fetchAll() as Promise<Submission[]>,
  });

  const statusMutation = useMutation({
    mutationFn: (input: { id: string; status: string }) => setStatus({ data: input }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-submissions"] }),
    onError: () => toast.error("A módosítás nem sikerült."),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => {
      toast.success("Megkeresés törölve.");
      queryClient.invalidateQueries({ queryKey: ["admin-submissions"] });
    },
    onError: () => toast.error("A törlés nem sikerült."),
  });

  const items = (data ?? []).filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [item.name, item.email, item.phone, item.message].join(" ").toLowerCase().includes(q);
  });

  const newCount = (data ?? []).filter((i) => i.status === "uj").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-border bg-card p-6 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Admin felület
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-primary">Megkeresések</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Összesen {data?.length ?? 0} üzenet, ebből {newCount} új.
          </p>
        </div>
        <Input
          placeholder="Keresés név, email, üzenet…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs bg-background"
        />
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Betöltés…</p>}
      {error && (
        <p className="text-sm text-destructive">
          {error instanceof Error ? error.message : "Nem sikerült betölteni az adatokat."}
        </p>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-primary">{item.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {item.email} · {item.phone}
                  {item.source ? ` · ${item.source}` : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(item.created_at).toLocaleString("hu-HU")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    item.status === "uj"
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {item.status === "uj" ? "Új" : "Feldolgozott"}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    statusMutation.mutate({
                      id: item.id,
                      status: item.status === "uj" ? "feldolgozott" : "uj",
                    })
                  }
                >
                  {item.status === "uj" ? "Feldolgozottnak jelöl" : "Visszaállít újra"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    if (confirm("Biztosan törli ezt a megkeresést?"))
                      deleteMutation.mutate(item.id);
                  }}
                >
                  Törlés
                </Button>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm text-foreground">{item.message}</p>
          </article>
        ))}
        {!isLoading && items.length === 0 && (
          <p className="text-sm text-muted-foreground">Nincs megjeleníthető megkeresés.</p>
        )}
      </div>
    </div>
  );
}
