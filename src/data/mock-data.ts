export const sopLibrary = [
  {
    id: "sop-onboarding",
    title: "Client Onboarding",
    description:
      "Step-by-step framework to welcome a new client, set expectations, and launch delivery within 72 hours.",
    checklist: [
      "Send welcome email with kickoff deck and timeline",
      "Collect access credentials via secure form",
      "Schedule strategy workshop with account owner",
      "Create shared workspace in Notion and Slack channel",
      "Publish kickoff recap and next-step tracker",
    ],
  },
  {
    id: "sop-sales-handoff",
    title: "Sales to Delivery Handoff",
    description:
      "Ensure every deal arrives with complete context and ready-to-execute deliverables for the delivery pod.",
    checklist: [
      "Review signed agreements and payment confirmation",
      "Populate deal brief template in CRM",
      "Tag delivery lead and SMEs on the new opportunity",
      "Upload discovery recordings and transcripts",
      "Book internal alignment touchpoint within 24 hours",
    ],
  },
  {
    id: "sop-incident-response",
    title: "Incident Response",
    description:
      "Playbook to triage, resolve, and communicate high-severity incidents across the team and stakeholders.",
    checklist: [
      "Activate incident bridge and notify response team",
      "Assign incident commander and scribe roles",
      "Document root cause timeline in shared log",
      "Publish status update to leadership every 30 minutes",
      "Lead post-mortem and archive action plan in SOP library",
    ],
  },
];

export const toolsCatalog = [
  {
    name: "Slack HQ",
    description: "Synchronous comms, incident channels, and team announcements.",
    href: "https://slack.com/signin",
    icon: "slack",
  },
  {
    name: "Google Drive",
    description: "Source of truth for decks, legal docs, and templates.",
    href: "https://drive.google.com",
    icon: "drive",
  },
  {
    name: "HubSpot CRM",
    description: "Track pipeline health and automate deal workflows.",
    href: "https://app.hubspot.com/login",
    icon: "crm",
  },
  {
    name: "Linear Issues",
    description: "Product backlog, sprint rituals, and release notes.",
    href: "https://linear.app/",
    icon: "linear",
  },
  {
    name: "Notion HQ",
    description: "Strategy docs, recap notes, and decision logs.",
    href: "https://www.notion.so/login",
    icon: "notion",
  },
];

import type { RoleKey } from "@/config/roles";

type TeamMember = {
  name: string;
  roleKey: RoleKey;
  role: string;
  email: string;
  phone: string;
  image: string;
};

export const teamDirectory: TeamMember[] = [
  {
    name: "Alex Taylor",
    roleKey: "captain",
    role: "Head of Operations",
    email: "alex.taylor@firstclass.xyz",
    phone: "+1 (415) 555-0101",
    image: "https://avatar.vercel.sh/alex?size=128",
  },
  {
    name: "Morgan Lee",
    roleKey: "first_officer",
    role: "SOP Architect",
    email: "morgan.lee@firstclass.xyz",
    phone: "+1 (917) 555-0176",
    image: "https://avatar.vercel.sh/morgan?size=128",
  },
  {
    name: "Jordan Rivera",
    roleKey: "air_traffic_control",
    role: "Mission Coordinator",
    email: "jordan.rivera@firstclass.xyz",
    phone: "+1 (305) 555-0145",
    image: "https://avatar.vercel.sh/jordan?size=128",
  },
  {
    name: "Sydney Chen",
    roleKey: "flight_engineer",
    role: "Program Manager",
    email: "sydney.chen@firstclass.xyz",
    phone: "+1 (206) 555-0199",
    image: "https://avatar.vercel.sh/sydney?size=128",
  },
  {
    name: "Drew Patel",
    roleKey: "ground_crew",
    role: "Support Lead",
    email: "drew.patel@firstclass.xyz",
    phone: "+1 (617) 555-0112",
    image: "https://avatar.vercel.sh/drew?size=128",
  },
  {
    name: "Jamie Lin",
    roleKey: "flight_attendant",
    role: "Client Success Partner",
    email: "jamie.lin@firstclass.xyz",
    phone: "+1 (702) 555-0164",
    image: "https://avatar.vercel.sh/jamie?size=128",
  },
];

export const resourceLibrary = [
  {
    title: "Escalation Call Script",
    description:
      "5-minute call structure to calm stakeholders, collect context, and secure next actions.",
    href: "https://www.notion.so/",
    type: "Playbook",
  },
  {
    title: "Weekly Ops Review Template",
    description:
      "Agenda + prompts to review KPIs, blockers, and roadmap decisions in 30 minutes.",
    href: "https://docs.google.com/document/",
    type: "Template",
  },
  {
    title: "Product Feedback Tracker",
    description:
      "Track signals from GTM, delivery, and CX to prioritize the next best ship.",
    href: "https://airtable.com/",
    type: "Database",
  },
  {
    title: "Crew Access Policies",
    description:
      "SQL snippets to enforce captain, first officer, and crew-level permissions in Supabase.",
    href: "https://docs.google.com/document/d/first-class-rls-sql",
    type: "Guide",
  },
];

export const embeddedDashboards = [
  {
    title: "North Star KPIs",
    description: "Real-time snapshot of revenue, retention, and referral loops.",
    embedUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTnzxZ7lVgr3rl_fakeDashboard/pubhtml?widget=true&headers=false",
  },
  {
    title: "Delivery Velocity",
    description: "Cycle time, throughput, and active sprint capacity.",
    embedUrl:
      "https://www.notion.so/embed/placeholder?dashboard=delivery-velocity",
  },
];

type FlightLogEntry = {
  id: string;
  actor: string;
  roleKey: RoleKey;
  action: string;
  timestamp: string;
};

export const flightLogs: FlightLogEntry[] = [
  {
    id: "log-001",
    actor: "Alex Taylor",
    roleKey: "captain",
    action: "Approved quarterly KPI refresh and published to dashboards.",
    timestamp: "2025-10-18T16:20:00.000Z",
  },
  {
    id: "log-002",
    actor: "Morgan Lee",
    roleKey: "first_officer",
    action: "Updated Client Onboarding SOP checklist with new compliance step.",
    timestamp: "2025-10-18T15:42:00.000Z",
  },
  {
    id: "log-003",
    actor: "Jordan Rivera",
    roleKey: "air_traffic_control",
    action: "Broadcasted incident channel alert to Ops war room.",
    timestamp: "2025-10-18T15:00:00.000Z",
  },
  {
    id: "log-004",
    actor: "Sydney Chen",
    roleKey: "flight_engineer",
    action: "Resolved deployment checklist tasks and closed runway ticket.",
    timestamp: "2025-10-18T14:10:00.000Z",
  },
];
