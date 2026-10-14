import { createFileRoute } from "@tanstack/react-router";

import { AreasPage } from "@/components/pages/InfoPages";
import { pageHead } from "@/i18n";

export const Route = createFileRoute("/szakteruletek")({
  head: () => pageHead("hu", "areas", "/szakteruletek"),
  component: AreasPage,
});
