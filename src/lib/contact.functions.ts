import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Kérem adja meg a nevét").max(100),
  email: z.string().trim().email("Érvénytelen email cím").max(255),
  phone: z.string().trim().min(6, "Kérem adja meg a telefonszámát").max(40),
  source: z.string().trim().max(100).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Kérem foglalja össze a jogi kérdését")
    .max(4000, "A szöveg túl hosszú"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: ContactInput) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const missingConfig = [
      ...(!process.env["SUPABASE_URL"] ? ["SUPABASE_URL"] : []),
      ...(!process.env["SUPABASE_SERVICE_ROLE_KEY"] ? ["SUPABASE_SERVICE_ROLE_KEY"] : []),
    ];

    if (missingConfig.length > 0) {
      console.error("submitContact configuration missing", missingConfig.join(", "));
      return {
        ok: false as const,
        error: "server_config" as const,
      };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email.toLowerCase())
      .gte("created_at", since);

    if ((count ?? 0) >= 3) {
      return { ok: false as const, error: "Túl sok megkeresés érkezett rövid időn belül." };
    }

    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone,
        source: data.source || null,
        message: data.message,
      })
      .select("id")
      .single();

    if (error) {
      console.error("submitContact insert", error.message);
      return { ok: false as const, error: "A beküldés nem sikerült. Kérem próbálja újra." };
    }

    let emailSent = true;
    try {
      const { notifyContact } = await import("./contact-mailer.server");
      await notifyContact({ ...data, id: row.id });
    } catch (mailError) {
      console.error("submitContact email", mailError);
      emailSent = false;
    }

    return { ok: true as const, emailSent };
  });
