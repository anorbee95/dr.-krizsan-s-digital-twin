import { MessageCircle } from "lucide-react";

import { SITE } from "@/content/site";
import { useT } from "@/i18n";

export function WhatsAppBubble() {
  const t = useT();
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label={t.common.whatsapp}
      className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
