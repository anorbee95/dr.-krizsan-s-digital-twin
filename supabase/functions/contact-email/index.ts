const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  source?: string;
  message: string;
};

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (typeof value !== "object" || value === null) return false;
  const submission = value as Record<string, unknown>;
  return (
    typeof submission.id === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      submission.id,
    ) &&
    typeof submission.name === "string" &&
    submission.name.trim().length >= 2 &&
    submission.name.length <= 100 &&
    typeof submission.email === "string" &&
    submission.email.length <= 255 &&
    submission.email === submission.email.trim() &&
    emailPattern.test(submission.email) &&
    typeof submission.phone === "string" &&
    submission.phone.length >= 6 &&
    submission.phone.length <= 40 &&
    (submission.source === undefined ||
      (typeof submission.source === "string" && submission.source.length <= 100)) &&
    typeof submission.message === "string" &&
    submission.message.trim().length >= 10 &&
    submission.message.length <= 4000
  );
}

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const functionSecret = Deno.env.get("CONTACT_EMAIL_FUNCTION_SECRET");
  if (!functionSecret) {
    console.error("CONTACT_EMAIL_FUNCTION_SECRET is not configured.");
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }
  if (request.headers.get("Authorization") !== `Bearer ${functionSecret}`) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let submission: unknown;
  try {
    submission = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (!isContactSubmission(submission)) {
    return Response.json({ error: "Invalid contact submission." }, { status: 400 });
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  const to = Deno.env.get("CONTACT_TO_EMAIL") ?? "office@drkrizsan.com";

  if (!resendApiKey || !from || !emailPattern.test(to)) {
    console.error("Resend email configuration is incomplete or invalid.");
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: submission.email,
        subject: "Új kapcsolatfelvételi üzenet a weboldalról",
        text: [
          "Új kapcsolatfelvételi üzenet érkezett a weboldalról.",
          "",
          `Név: ${submission.name}`,
          `Email: ${submission.email}`,
          `Telefon: ${submission.phone}`,
          `Honnan hallott rólam: ${submission.source || "-"}`,
          "",
          "Üzenet:",
          submission.message,
          "",
          `Azonosító: ${submission.id}`,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errorDetails = (await response.text()).slice(0, 1000);
      console.error("Resend email request failed.", {
        status: response.status,
        details: errorDetails,
      });
      return Response.json({ error: "Email delivery failed." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email delivery failed.", error);
    return Response.json({ error: "Email delivery failed." }, { status: 502 });
  }
});
