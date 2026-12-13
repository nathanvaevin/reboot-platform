/**
 * SAMPLE DATA for the CRM and administration prototype.
 *
 * Every organisation, person, amount and figure below is invented so the
 * interface has something realistic to show. None of it describes a real
 * institution, customer or commercial result.
 */

export type Category =
  | "Student"
  | "Young professional"
  | "Facilitator"
  | "Institution contact"
  | "Partner";

export type Contact = {
  id: string;
  name: string;
  email: string;
  org?: string;
  role?: string;
  category: Category;
  tags: string[];
  registered: string;
  lang: "EN" | "NL";
  status: "Active" | "Invited" | "Lead";
  consent: { product: boolean; marketing: boolean };
  history: { date: string; text: string }[];
};

export type Org = {
  id: string;
  name: string;
  type: "Research university" | "University of applied sciences" | "Company" | "Training organisation" | "Partner";
  city: string;
  relation: "Institutional licence" | "Pilot" | "Prospect" | "Partner";
  seats: number;
  active: number;
};

export const STAGES = [
  { id: "new", name: "New lead" },
  { id: "contacted", name: "Contacted" },
  { id: "qualified", name: "Qualified" },
  { id: "meeting", name: "Meeting" },
  { id: "proposal", name: "Proposal" },
  { id: "negotiation", name: "Negotiation" },
  { id: "won", name: "Won" },
  { id: "lost", name: "Lost" },
] as const;
export type StageId = (typeof STAGES)[number]["id"];

export type Deal = {
  id: string;
  title: string;
  org?: string;
  orgName?: string;
  contact: string;
  source: "Website" | "Demo request" | "Workshop enquiry" | "Book purchase" | "Referral" | "Partnership";
  value: number;
  stage: StageId;
  next: string;
  updated: string;
};

export type Programme = {
  id: string;
  name: string;
  org: string;
  cohort: string;
  facilitators: string[];
  start: string;
  end: string;
  enrolled: number;
  active14: number;
  circlesStarted: number;
  circlesCompleted: number;
  anchor: 1 | 2 | 3 | 4 | 5;
};

export type Task = {
  id: string;
  title: string;
  kind: "Follow-up" | "Meeting" | "Task";
  due: string;
  owner: string;
  about?: string;
  done: boolean;
};

export type Crm = {
  contacts: Contact[];
  orgs: Org[];
  deals: Deal[];
  programmes: Programme[];
  tasks: Task[];
  series: { month: string; registrations: number; active: number; revenue: number }[];
};

export function seedCrm(now: Date): Crm {
  const d = (n: number) => new Date(now.getTime() - n * 864e5).toISOString();
  const month = (back: number) => {
    const m = new Date(now.getFullYear(), now.getMonth() - back, 1);
    return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`;
  };

  const orgs: Org[] = [
    { id: "o1", name: "Hogeschool Westerkwartier", type: "University of applied sciences", city: "Groningen", relation: "Institutional licence", seats: 420, active: 287 },
    { id: "o2", name: "Universiteit Lage Landen", type: "Research university", city: "Utrecht", relation: "Pilot", seats: 120, active: 74 },
    { id: "o3", name: "IJsselvallei University of Applied Sciences", type: "University of applied sciences", city: "Deventer", relation: "Institutional licence", seats: 260, active: 181 },
    { id: "o4", name: "Kennemer Academie", type: "University of applied sciences", city: "Haarlem", relation: "Prospect", seats: 0, active: 0 },
    { id: "o5", name: "Veluwe Business School", type: "Training organisation", city: "Apeldoorn", relation: "Pilot", seats: 60, active: 41 },
    { id: "o6", name: "Noordkade Talent", type: "Company", city: "Rotterdam", relation: "Prospect", seats: 0, active: 0 },
    { id: "o7", name: "Studiesucces Collectief", type: "Partner", city: "Amsterdam", relation: "Partner", seats: 0, active: 0 },
    { id: "o8", name: "Maasdelta Hogeschool", type: "University of applied sciences", city: "Rotterdam", relation: "Prospect", seats: 0, active: 0 },
  ];

  const c = (
    id: string,
    name: string,
    category: Category,
    org: string | undefined,
    role: string,
    reg: number,
    extra: Partial<Contact> = {},
  ): Contact => ({
    id,
    name,
    email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.org`,
    org,
    role,
    category,
    tags: [],
    registered: d(reg),
    lang: "NL",
    status: "Active",
    consent: { product: true, marketing: false },
    history: [{ date: d(reg), text: "Account created" }],
    ...extra,
  });

  const contacts: Contact[] = [
    c("c1", "Marit de Boer", "Institution contact", "o1", "Programme lead, Study Success", 210, {
      tags: ["Decision maker", "HBO"],
      consent: { product: true, marketing: true },
      history: [
        { date: d(210), text: "Demo request via website" },
        { date: d(182), text: "Institutional licence signed — 420 seats" },
        { date: d(9), text: "Quarterly review call" },
      ],
    }),
    c("c2", "Jeroen Bakker", "Facilitator", "o1", "Lecturer & study coach", 176, { tags: ["Facilitator Guide", "HBO"] }),
    c("c3", "Fenna Visser", "Facilitator", "o1", "Study coach", 170, { tags: ["Facilitator Guide"] }),
    c("c4", "Prof. Annelies Hoekstra", "Institution contact", "o2", "Director of Education", 121, {
      tags: ["Decision maker", "WO"],
      lang: "EN",
      history: [
        { date: d(121), text: "Met at education innovation conference" },
        { date: d(88), text: "Pilot agreed — one honours cohort" },
      ],
    }),
    c("c5", "Daan Smits", "Facilitator", "o2", "Tutor, honours programme", 86, { lang: "EN" }),
    c("c6", "Sanne Kuipers", "Institution contact", "o3", "Head of Student Wellbeing", 240, {
      tags: ["Decision maker", "Wellbeing"],
      consent: { product: true, marketing: true },
    }),
    c("c7", "Ruben Postma", "Facilitator", "o3", "Lecturer", 198, { tags: ["Facilitator Guide"] }),
    c("c8", "Lotte van Dijk", "Institution contact", "o4", "Education innovation adviser", 34, {
      status: "Lead",
      tags: ["HBO", "Innovation"],
      history: [{ date: d(34), text: "Downloaded Facilitator Guide sample" }],
    }),
    c("c9", "Bram Hendriks", "Institution contact", "o5", "Programme manager", 97, { tags: ["Young professionals"] }),
    c("c10", "Yasmin El Amrani", "Institution contact", "o6", "Talent development lead", 18, {
      status: "Lead",
      lang: "EN",
      tags: ["Young professionals", "Corporate"],
      history: [{ date: d(18), text: "Workshop enquiry via website" }],
    }),
    c("c11", "Thijs Mulder", "Partner", "o7", "Founder", 140, { tags: ["Partnership"], consent: { product: true, marketing: true } }),
    c("c12", "Iris Jansen", "Student", "o1", "Year 2, Business Administration", 92, { tags: ["Cohort 26-A"] }),
    c("c13", "Milan Peters", "Student", "o1", "Year 1, Communication", 92, { tags: ["Cohort 26-A"] }),
    c("c14", "Noor Vermeulen", "Student", "o3", "Year 3, Social Work", 150, { tags: ["Cohort IJ-2"] }),
    c("c15", "Lars de Groot", "Student", "o2", "Honours programme", 80, { tags: ["Honours"], lang: "EN" }),
    c("c16", "Eva Willems", "Young professional", "o5", "Trainee", 60, { tags: ["Traineeship"] }),
    c("c17", "Finn Dekker", "Young professional", undefined, "Junior consultant", 26, {
      tags: ["Individual", "Book reader"],
      lang: "EN",
      consent: { product: true, marketing: true },
    }),
    c("c18", "Sophie Maas", "Student", undefined, "Individual account", 12, { tags: ["Individual"], status: "Active" }),
    c("c19", "Pieter Brouwer", "Institution contact", "o8", "Dean, School of Economics", 6, {
      status: "Lead",
      tags: ["Decision maker", "HBO"],
      history: [{ date: d(6), text: "Demo request via website" }],
    }),
    c("c20", "Julia Schouten", "Facilitator", "o5", "Trainer", 58, { status: "Invited" }),
  ];

  const deals: Deal[] = [
    { id: "d1", title: "Institution-wide rollout, year 1 students", org: "o8", contact: "Pieter Brouwer", source: "Demo request", value: 38000, stage: "new", next: "Reply with demo slots", updated: d(6) },
    { id: "d2", title: "Young professional programme — 2 cohorts", org: "o6", contact: "Yasmin El Amrani", source: "Workshop enquiry", value: 14500, stage: "contacted", next: "Intro call Thursday", updated: d(4) },
    { id: "d3", title: "Study coaching pilot, 3 programmes", org: "o4", contact: "Lotte van Dijk", source: "Website", value: 9800, stage: "qualified", next: "Share pilot outline", updated: d(11) },
    { id: "d4", title: "Honours pilot → faculty licence", org: "o2", contact: "Prof. Annelies Hoekstra", source: "Referral", value: 27500, stage: "meeting", next: "Pilot review with faculty board", updated: d(3) },
    { id: "d5", title: "Facilitator training day", org: "o3", contact: "Sanne Kuipers", source: "Workshop enquiry", value: 4200, stage: "proposal", next: "Proposal sent — follow up", updated: d(8) },
    { id: "d6", title: "Traineeship licence extension", org: "o5", contact: "Bram Hendriks", source: "Referral", value: 7600, stage: "negotiation", next: "Seat count to confirm", updated: d(2) },
    { id: "d7", title: "Institutional licence 2026–27", org: "o1", contact: "Marit de Boer", source: "Demo request", value: 42000, stage: "won", next: "Renewal conversation in spring", updated: d(182) },
    { id: "d8", title: "Wellbeing programme licence", org: "o3", contact: "Sanne Kuipers", source: "Website", value: 26000, stage: "won", next: "—", updated: d(205) },
    { id: "d9", title: "Content partnership", org: "o7", contact: "Thijs Mulder", source: "Partnership", value: 0, stage: "meeting", next: "Draft partnership note", updated: d(15) },
    { id: "d10", title: "Book bundle for mentor programme", orgName: "Individual enquiry", contact: "Finn Dekker", source: "Book purchase", value: 640, stage: "contacted", next: "Send bulk order info", updated: d(20) },
    { id: "d11", title: "Workshop for study association", orgName: "Study association (Utrecht)", contact: "Lars de Groot", source: "Workshop enquiry", value: 1200, stage: "lost", next: "No budget this year", updated: d(44) },
  ];

  const programmes: Programme[] = [
    { id: "p1", name: "Study Success — Semester 1", org: "o1", cohort: "Cohort 26-A", facilitators: ["Jeroen Bakker", "Fenna Visser"], start: d(92), end: d(-48), enrolled: 148, active14: 117, circlesStarted: 402, circlesCompleted: 268, anchor: 3 },
    { id: "p2", name: "Study Success — Semester 1", org: "o1", cohort: "Cohort 26-B", facilitators: ["Fenna Visser"], start: d(92), end: d(-48), enrolled: 139, active14: 96, circlesStarted: 311, circlesCompleted: 190, anchor: 3 },
    { id: "p3", name: "Wellbeing & Ownership", org: "o3", cohort: "Cohort IJ-2", facilitators: ["Ruben Postma"], start: d(150), end: d(-10), enrolled: 181, active14: 124, circlesStarted: 655, circlesCompleted: 498, anchor: 4 },
    { id: "p4", name: "Honours: Learn How You Operate", org: "o2", cohort: "Honours pilot", facilitators: ["Daan Smits"], start: d(80), end: d(-60), enrolled: 74, active14: 61, circlesStarted: 173, circlesCompleted: 102, anchor: 2 },
    { id: "p5", name: "Traineeship Reboot", org: "o5", cohort: "Trainees autumn", facilitators: ["Julia Schouten"], start: d(60), end: d(-80), enrolled: 41, active14: 29, circlesStarted: 77, circlesCompleted: 39, anchor: 2 },
  ];

  const tasks: Task[] = [
    { id: "t1", title: "Reply to demo request with three slots", kind: "Follow-up", due: d(-1), owner: "Koen", about: "Maasdelta Hogeschool", done: false },
    { id: "t2", title: "Intro call — young professional programme", kind: "Meeting", due: d(-3), owner: "Koen", about: "Noordkade Talent", done: false },
    { id: "t3", title: "Send pilot outline and Facilitator Guide extract", kind: "Task", due: d(-2), owner: "Team", about: "Kennemer Academie", done: false },
    { id: "t4", title: "Follow up on training day proposal", kind: "Follow-up", due: d(1), owner: "Koen", about: "IJsselvallei UAS", done: false },
    { id: "t5", title: "Prepare pilot review for faculty board", kind: "Task", due: d(-6), owner: "Team", about: "Universiteit Lage Landen", done: false },
    { id: "t6", title: "Confirm seat count for licence extension", kind: "Follow-up", due: d(-4), owner: "Koen", about: "Veluwe Business School", done: false },
    { id: "t7", title: "Quarterly review call", kind: "Meeting", due: d(9), owner: "Koen", about: "Hogeschool Westerkwartier", done: true },
    { id: "t8", title: "Onboarding email sequence — check Dutch copy", kind: "Task", due: d(-9), owner: "Team", done: false },
  ];

  const reg = [38, 52, 61, 74, 133, 286, 241, 118, 96];
  const act = [140, 176, 205, 238, 301, 512, 668, 702, 715];
  const rev = [2100, 3400, 3900, 26000, 4600, 48200, 9800, 12400, 6900];
  const series = reg.map((r, i) => ({
    month: month(reg.length - 1 - i),
    registrations: r,
    active: act[i],
    revenue: rev[i],
  }));

  return { contacts, orgs, deals, programmes, tasks, series };
}
