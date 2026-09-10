import { createFileRoute } from "@tanstack/react-router";

import { PostEditor } from "@/components/site/PostEditor";

export const Route = createFileRoute("/_authenticated/admin/szakcikkek/uj")({
  component: NewPost,
});

function NewPost() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-primary">Új szakcikk</h1>
      <PostEditor
        initial={{
          title: "",
          slug: "",
          excerpt: "",
          cover_image_url: "",
          content: "",
          published: false,
          published_at: "",
        }}
      />
    </div>
  );
}
