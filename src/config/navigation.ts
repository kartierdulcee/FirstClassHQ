type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "SOP Library", href: "/sop-library" },
  { label: "Tools", href: "/tools" },
  { label: "Team", href: "/team" },
  { label: "KPI", href: "/kpi" },
  { label: "Flight Log", href: "/flight-log" },
  { label: "Resources", href: "/resources" },
];

export type { NavItem };
