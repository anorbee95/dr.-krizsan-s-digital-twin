import type { ReactNode } from "react";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppBubble } from "./WhatsAppBubble";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}

export function PageHeading({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <section className="bg-primary py-16 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl font-semibold text-accent sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-3xl text-primary-foreground/85">{lead}</p>}
      </div>
    </section>
  );
}
