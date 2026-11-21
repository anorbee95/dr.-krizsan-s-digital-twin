import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CalendarDays, Eye, EyeOff, ImagePlus, Save } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { RichEditor } from "@/components/site/RichEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { savePost } from "@/lib/admin.functions";
import { uploadBlogImage } from "@/lib/upload-image";

export type PostValues = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image_url: string;
  content: string;
  published: boolean;
  published_at: string;
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function PostEditor({ initial }: { initial: PostValues }) {
  const save = useServerFn(savePost);
  const navigate = useNavigate();
  const [values, setValues] = useState<PostValues>(initial);
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const coverRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof PostValues>(key: K, value: PostValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      set("cover_image_url", await uploadBlogImage(file));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "A feltöltés nem sikerült.");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      await save({
        data: {
          ...(values.id ? { id: values.id } : {}),
          title: values.title,
          slug: values.slug || slugify(values.title),
          excerpt: values.excerpt,
          cover_image_url: values.cover_image_url,
          content: values.content,
          published: values.published,
          published_at: values.published_at,
        },
      });
      toast.success("Szakcikk mentve.");
      navigate({ to: "/admin/szakcikkek" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "A mentés nem sikerült.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-border bg-card p-6">
      <div className="space-y-2">
        <Label htmlFor="title">Cím</Label>
        <Input
          id="title"
          value={values.title}
          required
          onChange={(e) => {
            const title = e.target.value;
            setValues((v) => ({
              ...v,
              title,
              slug: v.slug && v.id ? v.slug : slugify(title),
            }));
          }}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="slug">URL azonosító</Label>
        <Input id="slug" value={values.slug} onChange={(e) => set("slug", e.target.value)} />
        <p className="text-xs text-muted-foreground">/szakcikkek/{values.slug || "cim"}</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="excerpt">Rövid összefoglaló</Label>
        <Textarea
          id="excerpt"
          rows={4}
          value={values.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <div>
          <Label>Borítókép</Label>
          <p className="mt-1 text-xs text-muted-foreground">
            Töltsön fel egy képet, vagy adjon meg egy közvetlen kép-URL-t.
          </p>
        </div>
        <div className="grid gap-5 rounded-xl border border-border bg-secondary/40 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-background">
            {values.cover_image_url ? (
              <img src={values.cover_image_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                <ImagePlus className="h-5 w-5" />
                <span>Előnézet</span>
              </div>
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <input ref={coverRef} type="file" accept="image/*" hidden onChange={onCover} />
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={uploading}
              onClick={() => coverRef.current?.click()}
            >
              <ImagePlus />
              {uploading ? "Feltöltés…" : "Kép kiválasztása és feltöltése"}
            </Button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              vagy adjon meg egy URL-t
              <span className="h-px flex-1 bg-border" />
            </div>
            <Label htmlFor="cover-image-url" className="sr-only">
              Borítókép URL
            </Label>
            <Input
              id="cover-image-url"
              type="url"
              placeholder="https://pelda.hu/kep.jpg"
              value={values.cover_image_url}
              className="bg-background"
              onChange={(e) => set("cover_image_url", e.target.value)}
            />
            {values.cover_image_url && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="self-start text-muted-foreground"
                onClick={() => set("cover_image_url", "")}
              >
                Borítókép eltávolítása
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Tartalom</Label>
        <RichEditor value={values.content} onChange={(html) => set("content", html)} />
      </div>
      <section
        aria-labelledby="publication-heading"
        className="overflow-hidden rounded-xl border border-border bg-secondary/40"
      >
        <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-5">
          <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              {values.published ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <Label id="publication-heading" htmlFor="published" className="cursor-pointer">
                  Megjelenés
                </Label>
                <Switch
                  id="published"
                  checked={values.published}
                  onCheckedChange={(published) => set("published", published)}
                  aria-describedby="publication-description"
                />
              </div>
              <p id="publication-description" className="mt-1 text-sm text-muted-foreground">
                {values.published
                  ? "A szakcikk megjelenik a weboldalon."
                  : "A szakcikk piszkozatként, csak az admin felületen látható."}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <Label htmlFor="published_at" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              Publikálás dátuma
            </Label>
            <Input
              id="published_at"
              type="date"
              className="mt-2"
              value={values.published_at}
              onChange={(e) => set("published_at", e.target.value)}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              {values.published
                ? "Üresen hagyva mentéskor a mai dátumot használjuk."
                : "A dátum a publikáláskor lesz érvényes."}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-border bg-card/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm text-muted-foreground">
            Mentse a módosításokat a szakcikk frissítéséhez.
          </p>
          <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            <Save className="h-4 w-4" />
            {pending ? "Mentés…" : "Szakcikk mentése"}
          </Button>
        </div>
      </section>
    </form>
  );
}
