import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "@/components/pages/InfoPages";
import { pageHead, toLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/adatkezelesi-szabalyzat")({
  head: ({ params }) =>
    pageHead(toLocale(params.lang), "privacy", "/adatkezelesi-szabalyzat"),
  component: PrivacyPage,
});
