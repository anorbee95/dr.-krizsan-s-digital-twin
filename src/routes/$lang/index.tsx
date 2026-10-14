import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { HomePage } from "@/components/pages/HomePage";
import { pageHead, toLocale } from "@/i18n";
import { postsQuery } from "@/lib/posts-query";

export const Route = createFileRoute("/$lang/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: ({ params }) => pageHead(toLocale(params.lang), "home", "/"),
  component: () => {
    const { data } = useSuspenseQuery(postsQuery);
    return <HomePage posts={data} />;
  },
});
