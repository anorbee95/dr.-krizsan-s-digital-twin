import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { PostsPage } from "@/components/pages/InfoPages";
import { pageHead } from "@/i18n";
import { postsQuery } from "@/lib/posts-query";

export const Route = createFileRoute("/szakcikkek/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => pageHead("hu", "posts", "/szakcikkek"),
  component: Posts,
});

function Posts() {
  const { data } = useSuspenseQuery(postsQuery);
  return <PostsPage posts={data} />;
}
