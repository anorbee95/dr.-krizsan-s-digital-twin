import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "@/components/pages/InfoPages";
import { pageHead } from "@/i18n";

export const Route = createFileRoute("/adatkezelesi-szabalyzat")({
  head: () => pageHead("hu", "privacy", "/adatkezelesi-szabalyzat"),
  component: PrivacyPage,
});
