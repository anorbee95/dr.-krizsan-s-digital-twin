import type { ContactInput } from "./contact.functions";

/**
 * Email küldés a beérkező megkeresésekről.
 * A tényleges küldés akkor aktiválódik, amikor a saját email domain be van állítva.
 */
export async function notifyContact(_submission: ContactInput & { id: string }) {
  return { sent: false as const, reason: "email_not_configured" as const };
}
