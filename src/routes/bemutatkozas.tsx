import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/InfoPages";
import { pageHead } from "@/i18n";

export const Route = createFileRoute("/bemutatkozas")({
  head: () => pageHead("hu", "about", "/bemutatkozas", { ogType: "profile" }),
  component: AboutPage,
});
