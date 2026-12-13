"use client";

import { BarChart3, Building2, CalendarCheck, GraduationCap, KanbanSquare, LayoutDashboard, Users } from "lucide-react";
import { Shell } from "@/components/shell/Shell";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/contacts", label: "Contacts", icon: Users },
  { href: "/admin/organisations", label: "Organisations", icon: Building2 },
  { href: "/admin/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/admin/programmes", label: "Programmes", icon: GraduationCap },
  { href: "/admin/activities", label: "Activities", icon: CalendarCheck },
  { href: "/admin/reports", label: "Reporting", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell
      area="Administration & CRM"
      nav={NAV}
      footer={
        <div className="rounded-2xl bg-sand/70 p-3 text-[12px] leading-relaxed text-mist">
          <p className="font-semibold text-ink">Sample data</p>
          <p>Every organisation, person and figure here is invented. Changes are saved in this browser only.</p>
        </div>
      }
    >
      {children}
    </Shell>
  );
}
