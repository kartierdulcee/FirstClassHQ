import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { RoleBadge, RoleAccessTag } from "@/components/ui/role-badge";
import { orderedRoles, resolveRole } from "@/config/roles";
import { teamDirectory } from "@/data/mock-data";

export default function TeamPage() {
  const sortedTeam = [...teamDirectory].sort((a, b) => {
    const aIndex = orderedRoles.indexOf(resolveRole(a.roleKey).key);
    const bIndex = orderedRoles.indexOf(resolveRole(b.roleKey).key);
    return aIndex - bIndex;
  });

  return (
    <section className="space-y-12">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
          Team
        </p>
        <h1 className="text-3xl font-semibold text-white">Operators on deck.</h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Spotlight the humans behind every playbook. Replace these avatars with your team members or
          sync live data from Supabase.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-2 2xl:grid-cols-3">
        {sortedTeam.map((member) => {
          const role = resolveRole(member.roleKey);

          return (
          <Card
            key={member.email}
            className="flex flex-col gap-4 border-neutral-900 bg-neutral-950/70"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-neutral-900">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg font-semibold">{member.name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
                <div className="flex flex-wrap items-center gap-2">
                  <RoleBadge role={role.key} />
                  <RoleAccessTag role={role.key} />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-2 text-neutral-200 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                {member.email}
              </a>
              <a
                href={`tel:${member.phone.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 text-neutral-200 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                {member.phone}
              </a>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                Mission Focus
              </p>
              <ul className="space-y-1 text-sm text-neutral-200">
                {role.focusAreas.map((focus) => (
                  <li key={focus}>• {focus}</li>
                ))}
              </ul>
            </div>
          </Card>
          );
        })}
      </div>
    </section>
  );
}
