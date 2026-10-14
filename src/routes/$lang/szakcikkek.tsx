import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { PostsPage } from "@/components/pages/InfoPages";
import { pageHead, toLocale } from "@/i18n";
import { postsQuery } from "@/lib/posts-query";

export const Route = createFileRoute("/$lang/szakcikkek")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: ({ params }) => pageHead(toLocale(params.lang), "posts", "/szakcikkek"),
  component: () => {
    const { data } = useSuspenseQuery(postsQuery);
    return <PostsPage posts={data} />;
  },
});
