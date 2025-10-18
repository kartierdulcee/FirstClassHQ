import { resolveRole, type RoleKey } from "@/config/roles";
import { cn } from "@/lib/utils";

type RoleBadgeProps = {
  role?: RoleKey | string | null;
  className?: string;
};

export function RoleBadge({ role, className }: RoleBadgeProps) {
  const definition = resolveRole(typeof role === "string" ? role : role ?? undefined);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-black",
        "bg-gradient-to-r",
        definition.badgeHue,
        className,
      )}
    >
      <span aria-hidden>{definition.emoji}</span>
      {definition.name}
    </span>
  );
}

export function RoleAccessTag({ role, className }: RoleBadgeProps) {
  const definition = resolveRole(typeof role === "string" ? role : role ?? undefined);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-[11px] font-medium uppercase text-neutral-300",
        className,
      )}
    >
      <span className="mr-1" aria-hidden>
        {definition.accessLabel}
      </span>
      {definition.accessLevel}
    </span>
  );
}
