import { Outlet, createFileRoute, notFound } from "@tanstack/react-router";

import { isForeignLocale } from "@/i18n";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isForeignLocale(params.lang)) throw notFound();
  },
  component: () => <Outlet />,
});
