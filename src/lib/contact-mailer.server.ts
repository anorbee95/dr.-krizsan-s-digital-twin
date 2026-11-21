import type { ContactInput } from "./contact.functions";

export async function notifyContact(submission: ContactInput & { id: string }) {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const functionSecret = process.env["CONTACT_EMAIL_FUNCTION_SECRET"];

  if (!supabaseUrl || !publishableKey || !functionSecret) {
    throw new Error("Missing Supabase contact email configuration.");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/contact-email`, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${functionSecret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submission),
  });

  if (!response.ok) {
    throw new Error(`Contact email function returned HTTP ${response.status}.`);
  }

  return { sent: true as const };
}
