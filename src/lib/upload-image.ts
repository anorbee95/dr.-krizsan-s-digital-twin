import { supabase } from "@/integrations/supabase/client";

export async function uploadBlogImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Csak képfájl tölthető fel.");
  if (file.size > 10 * 1024 * 1024) throw new Error("A kép legfeljebb 10 MB lehet.");

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    throw new Error("A képfeltöltéshez jelentkezzen be újra az admin felületre.");
  }

  const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });
  if (roleError) {
    console.error("uploadBlogImage role check", roleError.message);
    throw new Error("Nem sikerült ellenőrizni az admin jogosultságot.");
  }
  if (!isAdmin) {
    throw new Error("A képfeltöltéshez admin jogosultság szükséges.");
  }

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("blog-images")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  return supabase.storage.from("blog-images").getPublicUrl(path).data.publicUrl;
}
