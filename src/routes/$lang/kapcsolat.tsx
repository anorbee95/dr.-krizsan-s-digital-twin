import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/InfoPages";
import { pageHead, toLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/kapcsolat")({
  head: ({ params }) => pageHead(toLocale(params.lang), "contact", "/kapcsolat"),
  component: ContactPage,
});
