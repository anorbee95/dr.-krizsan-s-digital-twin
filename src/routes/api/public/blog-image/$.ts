import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/blog-image/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = (params as { _splat?: string })._splat ?? "";
        if (!/^[a-zA-Z0-9/_.-]+$/.test(path) || path.includes("..")) {
          return new Response("Not found", { status: 404 });
        }
        const supabaseUrl = process.env["SUPABASE_URL"];
        if (!supabaseUrl) {
          console.error("Blog image redirect: SUPABASE_URL is not configured.");
          return new Response("Image service is not configured.", { status: 500 });
        }
        const encodedPath = path.split("/").map(encodeURIComponent).join("/");
        return new Response(null, {
          status: 302,
          headers: {
            Location: `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/blog-images/${encodedPath}`,
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
