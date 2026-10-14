import { createFileRoute } from "@tanstack/react-router";

import { AreasPage } from "@/components/pages/InfoPages";
import { pageHead, toLocale } from "@/i18n";

export const Route = createFileRoute("/$lang/szakteruletek")({
  head: ({ params }) => pageHead(toLocale(params.lang), "areas", "/szakteruletek"),
  component: AreasPage,
});
