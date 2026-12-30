"use client";

import React, { useMemo, useState } from "react";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { teamDepartments, teamMembers, type TeamMember } from "@/data/team";
import { TeamMessageModal } from "./TeamMessageModal";

export function TeamDirectory() {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  const filtered = useMemo(() => {
    if (selectedDept === "All") return teamMembers;
    return teamMembers.filter((m) => m.department === selectedDept);
  }, [selectedDept]);

  return (
    <div className="space-y-8">
      {/* Department filter pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5">
        <button
          type="button"
          onClick={() => setSelectedDept("All")}
          className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
            selectedDept === "All"
              ? "bg-foreground text-background"
              : "border border-border bg-surface-elevated text-muted hover:border-foreground hover:text-foreground"
          }`}
        >
          All Departments ({teamMembers.length})
        </button>
        {teamDepartments.map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setSelectedDept(dept)}
            className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
              selectedDept === dept
                ? "bg-foreground text-background"
                : "border border-border bg-surface-elevated text-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Directory Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <article
            key={member.id}
            className="flex h-full flex-col rounded-sm border border-border-subtle bg-surface-elevated p-6 transition-colors hover:border-border"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-foreground font-display text-sm font-semibold tracking-wider text-background">
                  {member.initials}
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold leading-snug text-foreground">
                    {member.name}
                  </h2>
                  <p className="text-xs font-medium text-accent">{member.role}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
              <span className="rounded-sm bg-surface px-2 py-0.5 text-foreground">
                {member.department}
              </span>
              <span className="inline-flex items-center gap-1 rounded-sm border border-border-subtle px-2 py-0.5 text-muted">
                <MapPin className="h-3 w-3 text-accent" />
                {member.office}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {member.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {member.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-sm border border-border-subtle bg-background px-2 py-0.5 text-[11px] text-foreground/80"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-auto space-y-3 border-t border-border-subtle pt-4 mt-5">
              <div className="space-y-1.5 text-xs text-muted">
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-foreground hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">{member.email}</span>
                </a>
                <a
                  href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{member.phone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setActiveMember(member)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-accent"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Message Directly
              </button>
            </div>
          </article>
        ))}
      </div>

      <TeamMessageModal
        member={activeMember}
        onClose={() => setActiveMember(null)}
      />
    </div>
  );
}
