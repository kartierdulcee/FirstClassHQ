import type { RoleKey } from "@/config/roles";

type RoleChecklist = {
  headline: string;
  summary: string;
  missionFocus: Array<{
    sopId: string;
    callSign: string;
    priority: "command" | "monitor" | "execute";
    steps: string[];
  }>;
  quickActions: string[];
};

export const roleChecklistModes: Record<RoleKey, RoleChecklist> = {
  captain: {
    headline: "Command Checklist",
    summary:
      "Keep the crew aligned on the mission, audit KPIs, and approve any playbook changes before takeoff.",
    missionFocus: [
      {
        sopId: "sop-incident-response",
        callSign: "Mission oversight",
        priority: "command",
        steps: [
          "Review incident commander briefing and sign off on comms cadence",
          "Ensure post-mortem owners and deadlines are assigned",
        ],
      },
      {
        sopId: "sop-sales-handoff",
        callSign: "Revenue runway",
        priority: "monitor",
        steps: [
          "Verify new deal summaries include executive notes",
          "Approve resource allocation for delivery pods",
        ],
      },
    ],
    quickActions: [
      "Review KPI board",
      "Approve SOP updates",
      "Publish weekly captain's log",
    ],
  },
  first_officer: {
    headline: "Operations Checklist",
    summary:
      "Drive execution, keep SOPs fresh, and spin up teams for every new mission.",
    missionFocus: [
      {
        sopId: "sop-onboarding",
        callSign: "Launch control",
        priority: "execute",
        steps: [
          "Confirm kickoff workshop is scheduled",
          "Update shared workspace with delivery roadmap",
        ],
      },
      {
        sopId: "sop-sales-handoff",
        callSign: "Pipeline sync",
        priority: "monitor",
        steps: [
          "Populate CRM brief with resource assignments",
          "Loop delivery pod on any bespoke requirements",
        ],
      },
    ],
    quickActions: [
      "Assign delivery lead",
      "Update SOP landing page",
      "Escalate blockers to captain",
    ],
  },
  flight_engineer: {
    headline: "Systems Checklist",
    summary:
      "Execute the runbooks, wire in new tools, and keep the aircraft in perfect shape.",
    missionFocus: [
      {
        sopId: "sop-incident-response",
        callSign: "Stability sweeps",
        priority: "execute",
        steps: [
          "Spin up incident bridge and monitor telemetry",
          "Capture root-cause timeline in shared log",
        ],
      },
      {
        sopId: "sop-onboarding",
        callSign: "Systems prep",
        priority: "monitor",
        steps: [
          "Provision tool access and test integrations",
          "Baseline analytics dashboards for new client",
        ],
      },
    ],
    quickActions: [
      "Update tooling inventory",
      "Report incident learnings",
      "Sync with ground crew on runway readiness",
    ],
  },
  ground_crew: {
    headline: "Runway Checklist",
    summary:
      "Ensure every SOP step and checklist is ready for the next departure.",
    missionFocus: [
      {
        sopId: "sop-onboarding",
        callSign: "Gate prep",
        priority: "execute",
        steps: [
          "Confirm welcome comms and collateral are stocked",
          "Pre-check kickoff deck and templates",
        ],
      },
    ],
    quickActions: [
      "Refresh training docs",
      "QA checklists",
      "Flag supply issues to operations",
    ],
  },
  air_traffic_control: {
    headline: "Comms Checklist",
    summary:
      "Coordinate channels, log updates, and keep the crew synchronized mid-flight.",
    missionFocus: [
      {
        sopId: "sop-incident-response",
        callSign: "Tower comms",
        priority: "command",
        steps: [
          "Publish status updates every 30 minutes",
          "Capture stakeholder acknowledgements",
        ],
      },
    ],
    quickActions: [
      "Update notifications board",
      "Dispatch mission brief",
      "Audit chatter for unresolved tasks",
    ],
  },
  flight_attendant: {
    headline: "Cabin Checklist",
    summary:
      "Deliver front-line excellence and surface feedback from every passenger interaction.",
    missionFocus: [
      {
        sopId: "sop-onboarding",
        callSign: "Client welcome",
        priority: "execute",
        steps: [
          "Walk clients through onboarding checklist",
          "Collect feedback on experience within 48 hours",
        ],
      },
    ],
    quickActions: [
      "Review training modules",
      "Log client shoutouts",
      "Escalate service gaps",
    ],
  },
};

export type RoleChecklistKey = keyof typeof roleChecklistModes;
