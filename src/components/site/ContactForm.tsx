import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE, SOURCE_OPTIONS } from "@/content/site";
import { contactSchema, submitContact } from "@/lib/contact.functions";

const EMPTY = { name: "", email: "", phone: "", source: "", message: "" };

export function ContactForm() {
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
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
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
        toast.success("Köszönöm a megkeresést! Hamarosan válaszolok.");
      } else {
        toast.error(result.error);
      }
    } catch {
      toast.error("A beküldés nem sikerült. Kérem próbálja újra később.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <h3 className="text-xl font-semibold text-primary">Köszönöm a megkeresését!</h3>
        <p className="mt-3 text-sm text-muted-foreground">
          Üzenetét megkaptam, rövid időn belül felveszem Önnel a kapcsolatot. Sürgős esetben hívjon a{" "}
          <a href={SITE.phoneHref} className="text-primary underline">
            {SITE.phone}
          </a>{" "}
          számon.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Új üzenet írása
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Név *</Label>
          <Input id="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
          {errors["name"] && <p className="text-xs text-destructive">{errors["name"]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email cím *</Label>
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
          <Label htmlFor="phone">Telefonszám *</Label>
          <Input id="phone" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
          {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="source">Honnan hallhatott rólam?</Label>
          <select
            id="source"
            value={values.source}
            onChange={(e) => set("source", e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Kérem válasszon…</option>
            {SOURCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Jogi kérdés összefoglalása *</Label>
        <Textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
        {errors["message"] && <p className="text-xs text-destructive">{errors["message"]}</p>}
      </div>

      <p className="text-xs text-muted-foreground">
        Az űrlap elküldésével hozzájárul adatai kezeléséhez az adatkezelési szabályzat szerint.
      </p>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Küldés folyamatban…" : "Üzenet küldése"}
      </Button>
    </form>
  );
}
