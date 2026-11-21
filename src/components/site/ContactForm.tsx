import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";
import { useT } from "@/i18n";
import { contactSchema, submitContact } from "@/lib/contact.functions";

const EMPTY = { name: "", email: "", phone: "", source: "", message: "" };

export function ContactForm() {
  const t = useT();
  const send = useServerFn(submitContact);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  function set(key: keyof typeof EMPTY, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0]);
        const map: Record<string, string> = { name: t.form.errName, email: t.form.errEmail, phone: t.form.errPhone, message: t.form.errMessage };
        next[field] = map[field] ?? issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const result = await send({ data: parsed.data });
      if (result.ok) {
        setDone(true);
        setValues(EMPTY);
        if (result.emailSent) {
          toast.success(t.form.successToast);
        } else {
          toast.warning(t.form.emailWarning);
        }
      } else {
        toast.error(result.error === "server_config" ? t.form.serverConfigError : result.error);
      }
    } catch {
      toast.error(t.form.failToast);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <h3 className="text-xl font-semibold text-primary">{t.form.doneTitle}</h3>
        <p className="mt-3 text-sm text-muted-foreground">
          {t.form.doneBefore}{" "}
          <a href={SITE.phoneHref} className="text-primary underline">
            {SITE.phone}
          </a>
          {t.form.doneAfter.startsWith(".") ? "" : " "}
          {t.form.doneAfter}
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          {t.form.again}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{t.form.name}</Label>
          <Input id="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
          {errors["name"] && <p className="text-xs text-destructive">{errors["name"]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{t.form.email}</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
          />
          {errors["email"] && <p className="text-xs text-destructive">{errors["email"]}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">{t.form.phone}</Label>
          <Input id="phone" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
          {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="source">{t.form.source}</Label>
          <select
            id="source"
            value={values.source}
            onChange={(e) => set("source", e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">{t.form.choose}</option>
            {t.form.sources.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{t.form.message}</Label>
        <Textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
        {errors["message"] && <p className="text-xs text-destructive">{errors["message"]}</p>}
      </div>

      <p className="text-xs text-muted-foreground">
        {t.form.consent}
      </p>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? t.form.sending : t.form.submit}
      </Button>
    </form>
  );
}
