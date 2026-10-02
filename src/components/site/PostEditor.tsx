import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ImagePlus } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { RichEditor } from "@/components/site/RichEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
          rows={2}
          value={values.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>Borítókép</Label>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-dashed border-border bg-secondary sm:w-64">
            {values.cover_image_url ? (
              <img src={values.cover_image_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                Nincs borítókép
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={uploading}
                onClick={() => coverRef.current?.click()}
              >
                <ImagePlus className="mr-2 h-4 w-4" />
                {uploading ? "Feltöltés…" : "Kép feltöltése"}
              </Button>
              {values.cover_image_url && (
                <Button type="button" variant="ghost" onClick={() => set("cover_image_url", "")}>
                  Eltávolítás
                </Button>
              )}
            </div>
            <input ref={coverRef} type="file" accept="image/*" hidden onChange={onCover} />
            <Input
              placeholder="…vagy illesszen be egy kép URL-t"
              value={values.cover_image_url}
              onChange={(e) => set("cover_image_url", e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Tartalom</Label>
        <RichEditor value={values.content} onChange={(html) => set("content", html)} />
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={values.published}
            onChange={(e) => set("published", e.target.checked)}
          />
          Megjelent
        </label>
        <div className="space-y-1">
          <Label htmlFor="published_at" className="text-xs">
            Publikálás dátuma
          </Label>
          <Input
            id="published_at"
            type="date"
            value={values.published_at}
            onChange={(e) => set("published_at", e.target.value)}
          />
        </div>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Mentés…" : "Mentés"}
      </Button>
    </form>
  );
}
