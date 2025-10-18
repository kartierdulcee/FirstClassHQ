import { formatDistanceToNow } from "date-fns";
import { Card, CardDescription, CardHeader } from "@/components/ui/card";
import { RoleBadge } from "@/components/ui/role-badge";
import { flightLogs } from "@/data/mock-data";
import { resolveRole } from "@/config/roles";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type FlightLog = {
  id: string;
  actor: string;
  roleKey: string;
  action: string;
  timestamp: string;
};

async function loadFlightLogs(): Promise<FlightLog[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return flightLogs;
  }

  const { data, error } = await supabase
    .from("flight_logs")
    .select("id, actor, role_key, action, timestamp")
    .order("timestamp", { ascending: false })
    .limit(50);

  if (error || !data) {
    console.warn("Falling back to static flight logs:", error?.message);
    return flightLogs;
  }

  return data.map((entry) => ({
    id: entry.id ?? crypto.randomUUID(),
    actor: entry.actor ?? "Unknown crew member",
    roleKey: (entry.role_key ?? "captain") as string,
    action: entry.action ?? "Recorded an update.",
    timestamp: entry.timestamp ?? new Date().toISOString(),
  }));
}

function formatTimestamp(timestamp: string) {
  try {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  } catch {
    return "just now";
  }
}

export default async function FlightLogPage() {
  const logs = await loadFlightLogs();

  return (
    <section className="space-y-12">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
          Flight Log
        </p>
        <h1 className="text-3xl font-semibold text-white">Mission control audit trail.</h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Every update is tracked like a mission log. Connect your Supabase <code>flight_logs</code>{" "}
          table to capture real-time edits, approvals, and incident communications for your crew.
        </p>
      </header>

      <div className="space-y-4">
        {logs.map((entry) => {
          const role = resolveRole(entry.roleKey);

          return (
            <Card key={entry.id} className="border-blue-500/20 bg-[#020817]/90">
              <CardHeader className="flex-row items-center justify-between gap-4">
                <div className="space-y-2">
                  <RoleBadge role={role.key} />
                  <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-200">
                    <strong className="font-semibold text-white">{entry.actor}</strong>
                    <span className="text-neutral-500">logged</span>
                    <span>{entry.action}</span>
                  </div>
                </div>
                <CardDescription className="text-xs uppercase tracking-widest text-blue-300">
                  {formatTimestamp(entry.timestamp)}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
