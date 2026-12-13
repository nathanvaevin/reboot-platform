"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button, Kicker, cx } from "@/components/ui";
import { uid, useStore } from "@/lib/store";
import type { Category, Deal } from "@/lib/sample/crm";

const KINDS: { id: string; label: string; category: Category; source: Deal["source"] }[] = [
  { id: "institution", label: "A university or educational institution", category: "Institution contact", source: "Demo request" },
  { id: "facilitator", label: "A lecturer, coach or facilitator", category: "Facilitator", source: "Website" },
  { id: "company", label: "A company or training organisation", category: "Institution contact", source: "Workshop enquiry" },
  { id: "individual", label: "A student or young professional", category: "Student", source: "Website" },
  { id: "partner", label: "A potential partner", category: "Partner", source: "Partnership" },
];

export default function ContactPage() {
  const { setCrm } = useStore();
  const [f, setF] = useState({ name: "", email: "", org: "", kind: "institution", message: "", consent: false });
  const [sent, setSent] = useState(false);
  const ok = f.name.trim() && /\S+@\S+\.\S+/.test(f.email) && f.consent;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    const k = KINDS.find((x) => x.id === f.kind)!;
    const now = new Date().toISOString();
    setCrm((c) => ({
      ...c,
      contacts: [
        {
          id: uid(),
          name: f.name.trim(),
          email: f.email.trim(),
          role: f.org.trim() || undefined,
          category: k.category,
          tags: ["Website enquiry"],
          registered: now,
          lang: "EN",
          status: "Lead",
          consent: { product: true, marketing: false },
          history: [{ date: now, text: `Contact form: ${f.message.trim() || "(no message)"}` }],
        },
        ...c.contacts,
      ],
      deals: [
        {
          id: uid(),
          title: f.message.trim().slice(0, 70) || `Enquiry from ${f.name.trim()}`,
          orgName: f.org.trim() || "—",
          contact: f.name.trim(),
          source: k.source,
          value: 0,
          stage: "new",
          next: "Reply to website enquiry",
          updated: now,
        },
        ...c.deals,
      ],
    }));
    setSent(true);
  };

  const input = "w-full rounded-xl border border-line bg-card px-4 py-3 text-[15px] focus:border-teal focus:outline-none";

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-20 sm:px-8 lg:grid-cols-2 lg:pt-28">
      <div>
        <Kicker>Contact</Kicker>
        <h1 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)]">Asking for help is also a next move.</h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mist">
          Whether you want to bring REBOOT into a programme, train facilitators, or simply ask a question — start
          here.
        </p>
        <p className="mt-10 rounded-2xl border border-dashed border-ink/25 p-4 text-sm leading-relaxed text-mist">
          <strong className="text-ink">Prototype note.</strong> No email is sent. Submitting this form creates a contact
          and a new lead in the demo CRM, stored in this browser only — open Administration → Pipeline to see it
          arrive.
        </p>
      </div>

      {sent ? (
        <div className="flex flex-col items-start justify-center rounded-[2rem] border border-line bg-card p-10 shadow-soft">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-paper">
            <Check />
          </span>
          <p className="display mt-6 text-[2rem]">Saved to the demo pipeline.</p>
          <p className="mt-3 text-mist">Nothing has been sent anywhere. The lead now sits under “New lead”.</p>
          <div className="mt-7 flex gap-2">
            <Button href="/admin/pipeline">Open the pipeline</Button>
            <Button variant="outline" onClick={() => { setSent(false); setF({ ...f, message: "" }); }}>
              Send another
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 rounded-[2rem] border border-line bg-card p-7 shadow-soft sm:p-9">
          <label className="grid gap-1.5 text-sm font-semibold">
            Your name
            <input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" required />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Email
            <input type="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" required />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Organisation <span className="font-normal text-mist">(optional)</span>
            <input className={input} value={f.org} onChange={(e) => setF({ ...f, org: e.target.value })} autoComplete="organization" />
          </label>
          <fieldset className="grid gap-2">
            <legend className="mb-1 text-sm font-semibold">I am writing as</legend>
            {KINDS.map((k) => (
              <label key={k.id} className={cx("flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-[14.5px] transition-colors", f.kind === k.id ? "border-teal bg-teal-soft/50" : "border-line hover:border-ink/30")}>
                <input type="radio" name="kind" checked={f.kind === k.id} onChange={() => setF({ ...f, kind: k.id })} className="accent-[var(--color-teal)]" />
                {k.label}
              </label>
            ))}
          </fieldset>
          <label className="grid gap-1.5 text-sm font-semibold">
            What would you like to explore?
            <textarea className={cx(input, "min-h-28")} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          </label>
          <label className="flex items-start gap-3 text-sm text-mist">
            <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-1 accent-[var(--color-teal)]" />
            I agree that REBOOT may store these details to respond to my enquiry.
          </label>
          <Button type="submit" size="lg" disabled={!ok}>
            Send enquiry
          </Button>
        </form>
      )}
    </div>
  );
}
