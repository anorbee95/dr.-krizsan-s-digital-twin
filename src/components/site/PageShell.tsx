import type { ReactNode } from "react";

import BG from "../../assets/bg.avif";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppBubble } from "./WhatsAppBubble";

export function PageShell({ children, plain = false }: { children: ReactNode; plain?: boolean }) {
  return (
    <div
      className="relative flex min-h-screen flex-col bg-background"
      style={
        plain
          ? undefined
          : {
              backgroundImage: `linear-gradient(rgba(21, 58, 132, 0.32), rgba(21, 58, 132, 0.32)), url(${BG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }
      }
    >
      <Header />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}

export function PageHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <section
      className="relative overflow-hidden py-16 text-primary-foreground"
      style={{
        backgroundImage: "linear-gradient(rgba(21, 58, 132, 0.28), rgba(21, 58, 132, 0.28))",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl font-semibold text-accent sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-3xl text-primary-foreground/85">{lead}</p>}
      </div>
    </section>
  );
}
