import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/InfoPages";
import { pageHead } from "@/i18n";

export const Route = createFileRoute("/kapcsolat")({
  head: () => pageHead("hu", "contact", "/kapcsolat"),
  component: ContactPage,
});
