import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { HomePage } from "@/components/pages/HomePage";
import { pageHead } from "@/i18n";
import { postsQuery } from "@/lib/posts-query";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  head: () => pageHead("hu", "home", "/"),
  component: Home,
});

function Home() {
  const { data } = useSuspenseQuery(postsQuery);
  return <HomePage posts={data} />;
}
