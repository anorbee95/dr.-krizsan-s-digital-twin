import { supabase } from "@/integrations/supabase/client";

export async function uploadBlogImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Csak képfájl tölthető fel.");
  if (file.size > 10 * 1024 * 1024) throw new Error("A kép legfeljebb 10 MB lehet.");
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("blog-images")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  return `/api/public/blog-image/${path}`;
}
