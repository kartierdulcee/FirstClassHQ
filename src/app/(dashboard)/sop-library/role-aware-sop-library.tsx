"use client";

import { useMemo } from "react";
import { useUser } from "@clerk/nextjs";
import { CheckCircle2, Wand2 } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleBadge } from "@/components/ui/role-badge";
import { roleChecklistModes } from "@/data/role-checklists";
import { resolveRole, type RoleKey } from "@/config/roles";
import { resolveRoleForUser } from "@/config/role-assignments";
import type { Sop } from "@/types/sop";
import { cn } from "@/lib/utils";

type RoleAwareSopLibraryProps = {
  sops: Sop[];
};

type MissionFocus = {
  sop: Sop;
  focus?: {
    sopId: string;
    callSign: string;
    priority: "command" | "monitor" | "execute";
    steps: string[];
  };
};

type RoleChecklistPanelProps = {
  roleKey: RoleKey;
  sops: Sop[];
  hint?: string;
};

const priorityBadgeStyles: Record<string, string> = {
  command: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  monitor: "border-neutral-500/40 bg-neutral-500/10 text-neutral-200",
  execute: "border-sky-500/40 bg-sky-500/10 text-sky-200",
};

const priorityLabels: Record<string, string> = {
  command: "Command",
  monitor: "Monitor",
  execute: "Execute",
};

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export function RoleAwareSopLibrary({ sops }: RoleAwareSopLibraryProps) {
  if (hasClerk) {
    return <RoleAwareSopLibraryWithClerk sops={sops} />;
  }

  return (
    <RoleChecklistPanel
      roleKey="captain"
      sops={sops}
      hint="Demo mode: defaulting to Captain. Configure Clerk to personalize crew roles."
    />
  );
}

function RoleAwareSopLibraryWithClerk({ sops }: RoleAwareSopLibraryProps) {
  const { user } = useUser();

  const assignedRole = useMemo<RoleKey>(() => {
    const fallback =
      (typeof user?.publicMetadata?.role === "string" && user.publicMetadata.role) ||
      (typeof user?.unsafeMetadata?.role === "string" && user.unsafeMetadata.role) ||
      undefined;

    return resolveRoleForUser(user?.id, fallback);
  }, [user?.id, user?.publicMetadata, user?.unsafeMetadata]);

  const definition = resolveRole(assignedRole);

  return (
    <RoleChecklistPanel
      roleKey={assignedRole}
      sops={sops}
      hint={`Assigned automatically as ${definition.name}.`}
    />
  );
}

function RoleChecklistPanel({ roleKey, sops, hint }: RoleChecklistPanelProps) {
  const checklist = roleChecklistModes[roleKey];
  const definition = resolveRole(roleKey);

  const missionFocus = useMemo<MissionFocus[]>(() => {
    const focusMap = new Map(
      checklist.missionFocus.map((focus) => [focus.sopId, focus]),
    );

    return sops.map((sop) => ({
      sop,
      focus: focusMap.get(sop.id),
    }));
  }, [checklist.missionFocus, sops]);

  return (
    <div className="space-y-6">
      <Card className="border-blue-500/20 bg-[#020817]/90">
        <CardHeader className="flex-col items-start gap-4">
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <RoleBadge role={definition.key} />
              <CardTitle>{checklist.headline}</CardTitle>
              <CardDescription>{checklist.summary}</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Wand2 className="h-4 w-4" />
              {hint ?? `Assigned role: ${definition.name}`}
            </div>
          </div>
        </CardHeader>
        <div className="flex flex-wrap gap-2 border-t border-blue-500/20 px-6 py-4">
          {checklist.quickActions.map((action) => (
            <span
              key={action}
              className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-xs text-blue-100"
            >
              {action}
            </span>
          ))}
        </div>
      </Card>

      <div className="grid gap-12 lg:grid-cols-2 2xl:grid-cols-3">
        {missionFocus.map(({ sop, focus }) => (
          <Card key={sop.id} className="space-y-5 border-blue-500/20 bg-[#020817]/90">
            <CardHeader className="flex-col items-start gap-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-500">
                <span>{definition.emoji}</span>
                {focus ? focus.callSign : "Standard Operating Procedure"}
              </div>
              <CardTitle>{sop.title}</CardTitle>
              <CardDescription>{sop.description}</CardDescription>
              {focus ? (
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em]",
                    priorityBadgeStyles[focus.priority],
                  )}
                >
                  {priorityLabels[focus.priority] ?? "Execute"}
                </span>
              ) : null}
            </CardHeader>

            <div className="space-y-3 px-6 pb-6">
              {(focus ? focus.steps : sop.checklist).map((step) => (
                <div
                  key={step}
                  className="flex items-start gap-3 rounded-2xl border border-blue-500/15 bg-blue-500/5 px-4 py-3 text-sm text-neutral-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-400" />
                  <span>{step}</span>
                </div>
              ))}
              {focus ? (
                <p className="text-xs text-neutral-500">Remaining steps available in full SOP reference.</p>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
