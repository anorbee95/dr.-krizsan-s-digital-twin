import { queryOptions } from "@tanstack/react-query";

import { listPublishedPosts } from "@/lib/blog.functions";

export const postsQuery = queryOptions({
  queryKey: ["published-posts"],
  queryFn: () => listPublishedPosts(),
});
