import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/InfoPages";
import { pageHead, toLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/bemutatkozas")({
  head: ({ params }) =>
    pageHead(toLocale(params.lang), "about", "/bemutatkozas", { ogType: "profile" }),
  component: AboutPage,
});
