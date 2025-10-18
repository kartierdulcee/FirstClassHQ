import type { LucideIcon } from "lucide-react";
import {
  Crown,
  Medal,
  Route,
  PlaneTakeoff,
  Radar,
  Headset,
} from "lucide-react";

export type RoleKey =
  | "captain"
  | "first_officer"
  | "flight_engineer"
  | "ground_crew"
  | "air_traffic_control"
  | "flight_attendant";

export type RoleDefinition = {
  key: RoleKey;
  name: string;
  emoji: string;
  description: string;
  accessLevel: string;
  accessLabel: string;
  badgeHue: string;
  Icon: LucideIcon;
  focusAreas: string[];
};

export const roleDefinitions: Record<RoleKey, RoleDefinition> = {
  captain: {
    key: "captain",
    name: "Captain",
    emoji: "✈️",
    description:
      "Pilot-in-command overseeing the entire command center, policies, and team direction.",
    accessLevel: "Full access",
    accessLabel: "🔥",
    badgeHue: "from-yellow-400 via-amber-400 to-yellow-500",
    Icon: Crown,
    focusAreas: ["Global policies", "Executive KPI reviews", "Crew approvals"],
  },
  first_officer: {
    key: "first_officer",
    name: "First Officer",
    emoji: "🛫",
    description:
      "Co-pilot keeping SOPs, teams, and KPIs in motion without altering guardrails.",
    accessLevel: "High access",
    accessLabel: "✅",
    badgeHue: "from-zinc-300 via-slate-200 to-zinc-100",
    Icon: Medal,
    focusAreas: ["Team operations", "SOP authoring", "KPI monitoring"],
  },
  flight_engineer: {
    key: "flight_engineer",
    name: "Flight Engineer",
    emoji: "🧭",
    description:
      "Systems operator executing playbooks, adding tools, and logging incidents.",
    accessLevel: "Moderate access",
    accessLabel: "⚙️",
    badgeHue: "from-sky-500 via-blue-500 to-sky-400",
    Icon: Route,
    focusAreas: ["Checklist execution", "Tool maintenance", "Incident response"],
  },
  ground_crew: {
    key: "ground_crew",
    name: "Ground Crew",
    emoji: "🛠",
    description:
      "Support squad ensuring SOP readiness, training, and runway operations.",
    accessLevel: "Limited access",
    accessLabel: "🧱",
    badgeHue: "from-blue-500 via-indigo-500 to-blue-400",
    Icon: PlaneTakeoff,
    focusAreas: ["Runway prep", "Checklist reviews", "Issue escalation"],
  },
  air_traffic_control: {
    key: "air_traffic_control",
    name: "Air Traffic Control",
    emoji: "🎧",
    description:
      "Mission coordinators orchestrating communications, notifications, and assignments.",
    accessLevel: "Specialized access",
    accessLabel: "📡",
    badgeHue: "from-emerald-500 via-teal-500 to-emerald-400",
    Icon: Radar,
    focusAreas: ["Notifications desk", "Task routing", "Status broadcasts"],
  },
  flight_attendant: {
    key: "flight_attendant",
    name: "Flight Attendant",
    emoji: "🧑‍✈️",
    description:
      "Client-facing operators delivering playbooks and delight on the front line.",
    accessLevel: "Viewer access",
    accessLabel: "🪶",
    badgeHue: "from-indigo-400 via-blue-400 to-indigo-300",
    Icon: Headset,
    focusAreas: ["Client protocols", "Training decks", "Feedback intake"],
  },
};

export const orderedRoles: RoleKey[] = [
  "captain",
  "first_officer",
  "air_traffic_control",
  "flight_engineer",
  "ground_crew",
  "flight_attendant",
];

export function resolveRole(key?: string | null): RoleDefinition {
  if (!key) {
    return roleDefinitions.captain;
  }

  const normalized = key.toLowerCase().replace(/[\s-]+/g, "_") as RoleKey;

  return roleDefinitions[normalized] ?? roleDefinitions.captain;
}
