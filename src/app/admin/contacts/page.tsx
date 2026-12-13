"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Plus, Search, X } from "lucide-react";
import { gated } from "@/components/shell/Shell";
import { Button, PageHeader, Pill, SampleNote, cx } from "@/components/ui";
import { downloadCsv } from "@/components/viz/Charts";
import type { Category, Contact } from "@/lib/sample/crm";
import { fmtDate, uid, useStore } from "@/lib/store";

const CATS: Category[] = ["Student", "Young professional", "Facilitator", "Institution contact", "Partner"];
const STATUS_TONE = { Active: "teal", Invited: "sky", Lead: "sun" } as const;
const input = "rounded-xl border border-line bg-card px-3.5 py-2 text-[14px] focus:border-teal focus:outline-none";

function Contacts() {
  const { state, setCrm } = useStore();
  const { contacts, orgs } = state.crm;
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");
  const [status, setStatus] = useState<Contact["status"] | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [nf, setNf] = useState({ name: "", email: "", category: "Institution contact" as Category, org: "" });
  const orgName = (id?: string) => orgs.find((o) => o.id === id)?.name ?? "";

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return contacts.filter(
      (c) =>
        (cat === "All" || c.category === cat) &&
        (status === "All" || c.status === status) &&
        (!needle || [c.name, c.email, c.role ?? "", orgs.find((o) => o.id === c.org)?.name ?? "", ...c.tags].some((v) => v.toLowerCase().includes(needle))),
    );
  }, [contacts, orgs, q, cat, status]);
  const open = contacts.find((c) => c.id === openId) ?? null;
  const patch = (id: string, p: Partial<Contact>) => setCrm((c) => ({ ...c, contacts: c.contacts.map((x) => (x.id === id ? { ...x, ...p } : x)) }));

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nf.name.trim() || !nf.email.trim()) return;
    const now = new Date().toISOString();
    setCrm((c) => ({
      ...c,
      contacts: [{ id: uid(), name: nf.name.trim(), email: nf.email.trim(), org: nf.org || undefined, category: nf.category, tags: [], registered: now, lang: "NL", status: "Lead", consent: { product: false, marketing: false }, history: [{ date: now, text: "Added manually" }] }, ...c.contacts],
    }));
    setNf({ name: "", email: "", category: "Institution contact", org: "" });
    setAdding(false);
  };

  return (
    <div>
      <PageHeader kicker="CRM" title="Contacts" lead="Students, professionals, facilitators, institution contacts and partners.">
        <SampleNote />
        <Button variant="outline" size="sm" onClick={() => downloadCsv("reboot-contacts.csv", [["Name", "Email", "Organisation", "Category", "Status", "Language", "Tags", "Registered", "Product updates", "Marketing"], ...rows.map((c) => [c.name, c.email, orgName(c.org), c.category, c.status, c.lang, c.tags.join("; "), c.registered.slice(0, 10), c.consent.product ? "yes" : "no", c.consent.marketing ? "yes" : "no"])])}>
          <Download size={14} /> Export {rows.length}
        </Button>
        <Button size="sm" onClick={() => setAdding((a) => !a)}><Plus size={15} /> New contact</Button>
      </PageHeader>

      {adding && (
        <form onSubmit={add} className="mb-5 grid gap-3 rounded-3xl border border-teal/40 bg-card p-5 sm:grid-cols-[1fr_1fr_auto_1fr_auto]">
          <input className={input} placeholder="Full name" aria-label="Full name" value={nf.name} onChange={(e) => setNf({ ...nf, name: e.target.value })} required />
          <input className={input} type="email" placeholder="Email" aria-label="Email" value={nf.email} onChange={(e) => setNf({ ...nf, email: e.target.value })} required />
          <select className={input} aria-label="Category" value={nf.category} onChange={(e) => setNf({ ...nf, category: e.target.value as Category })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
          <select className={input} aria-label="Organisation" value={nf.org} onChange={(e) => setNf({ ...nf, org: e.target.value })}><option value="">No organisation</option>{orgs.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>
          <Button type="submit" size="sm">Add</Button>
        </form>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[220px] flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
          <input className={cx(input, "w-full pl-10")} placeholder="Search name, email, organisation, tag…" aria-label="Search contacts" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select className={input} aria-label="Filter by category" value={cat} onChange={(e) => setCat(e.target.value as Category | "All")}><option value="All">All categories</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <select className={input} aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value as Contact["status"] | "All")}><option value="All">All statuses</option><option>Active</option><option>Invited</option><option>Lead</option></select>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-line bg-card shadow-soft">
        <table className="w-full min-w-[820px] text-left text-[14px]">
          <thead className="border-b border-line bg-sand/50 text-[11px] uppercase tracking-[0.14em] text-mist">
            <tr>{["Name", "Organisation", "Category", "Status", "Tags", "Registered"].map((h) => <th key={h} className="px-4 py-3 font-bold first:pl-5">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} onClick={() => setOpenId(c.id)} className="cursor-pointer border-b border-line last:border-0 hover:bg-sand/40">
                <td className="py-3 pl-5 pr-4">
                  <button className="text-left font-semibold hover:underline" onClick={(e) => { e.stopPropagation(); setOpenId(c.id); }}>{c.name}</button>
                  <span className="block text-[12.5px] text-mist">{c.role}</span>
                </td>
                <td className="px-4 py-3 text-ink/80">{orgName(c.org) || <span className="text-mist">—</span>}</td>
                <td className="px-4 py-3">{c.category}</td>
                <td className="px-4 py-3"><Pill tone={STATUS_TONE[c.status]}>{c.status}</Pill></td>
                <td className="px-4 py-3"><span className="flex flex-wrap gap-1">{c.tags.map((t) => <Pill key={t}>{t}</Pill>)}</span></td>
                <td className="px-4 py-3 tabular-nums text-mist">{fmtDate(c.registered)}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-mist">No contacts match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[13px] text-mist">{rows.length} of {contacts.length} contacts</p>

      <AnimatePresence>{open && <ContactDrawer key={open.id} c={open} org={orgName(open.org)} onClose={() => setOpenId(null)} patch={(p) => patch(open.id, p)} />}</AnimatePresence>
    </div>
  );
}

function ContactDrawer({ c, org, onClose, patch }: { c: Contact; org: string; onClose: () => void; patch: (p: Partial<Contact>) => void }) {
  const [note, setNote] = useState("");
  const [tag, setTag] = useState("");
  return (
    <>
      <motion.div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside role="dialog" aria-label={c.name} className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-y-auto bg-paper p-6 shadow-lift sm:p-8" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 34 }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">{c.category}</p>
            <h2 className="display mt-1 text-[2rem]">{c.name}</h2>
            <p className="text-[14px] text-mist">{[c.role, org].filter(Boolean).join(" · ")}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-sand" aria-label="Close"><X /></button>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
          <div className="col-span-2"><dt className="text-mist">Email</dt><dd className="font-medium">{c.email}</dd></div>
          <div><dt className="text-mist">Registered</dt><dd className="font-medium">{fmtDate(c.registered)}</dd></div>
          <div><dt className="text-mist">Language</dt><dd className="font-medium">{c.lang === "NL" ? "Dutch" : "English"}</dd></div>
          <div>
            <dt className="text-mist">Status</dt>
            <dd><select className={cx(input, "mt-1 !py-1.5")} value={c.status} aria-label="Status" onChange={(e) => patch({ status: e.target.value as Contact["status"] })}><option>Active</option><option>Invited</option><option>Lead</option></select></dd>
          </div>
        </dl>

        <section className="mt-7">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Tags</h3>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {c.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[12px] font-semibold">{t}<button onClick={() => patch({ tags: c.tags.filter((x) => x !== t) })} aria-label={`Remove ${t}`} className="text-mist hover:text-rose"><X size={11} /></button></span>
            ))}
            <form onSubmit={(e) => { e.preventDefault(); if (tag.trim() && !c.tags.includes(tag.trim())) patch({ tags: [...c.tags, tag.trim()] }); setTag(""); }}>
              <input value={tag} onChange={(e) => setTag(e.target.value)} placeholder="+ tag" aria-label="Add tag" className="w-24 rounded-full border border-dashed border-ink/30 bg-transparent px-2.5 py-0.5 text-[12px] focus:outline-none" />
            </form>
          </div>
        </section>

        <section className="mt-7">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Consent and communication preferences</h3>
          <div className="mt-2 grid gap-2">
            {([["product", "Product and programme updates"], ["marketing", "News, events and marketing"]] as const).map(([k, label]) => (
              <label key={k} className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-line bg-card px-4 py-3 text-[14.5px]">
                {label}
                <input type="checkbox" checked={c.consent[k]} onChange={(e) => patch({ consent: { ...c.consent, [k]: e.target.checked }, history: [{ date: new Date().toISOString(), text: `Consent ${e.target.checked ? "given" : "withdrawn"}: ${label.toLowerCase()}` }, ...c.history] })} className="h-4 w-4 accent-[var(--color-teal)]" />
              </label>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Contact history</h3>
          <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; patch({ history: [{ date: new Date().toISOString(), text: note.trim() }, ...c.history] }); setNote(""); }}>
            <input className={cx(input, "min-w-0 flex-1")} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Log a call, email or meeting…" aria-label="Log an interaction" />
            <Button type="submit" size="sm" disabled={!note.trim()}>Log</Button>
          </form>
          <ol className="mt-3 grid gap-2 border-l border-line pl-4">
            {[...c.history].sort((a, b) => b.date.localeCompare(a.date)).map((h, i) => (
              <li key={i} className="text-[14px]"><span className="text-[12px] text-mist">{fmtDate(h.date)}</span><br />{h.text}</li>
            ))}
          </ol>
        </section>

        <p className="mt-8 rounded-2xl border border-dashed border-ink/25 p-3 text-[13px] leading-relaxed text-mist">
          This record holds relationship data only. Personal development content is not part of the CRM.
        </p>
      </motion.aside>
    </>
  );
}

export default gated(Contacts);
