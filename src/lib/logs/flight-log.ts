import { getSupabaseServerClient } from "@/lib/supabase/server";

type FlightLogPayload = {
  actor: string;
  roleKey: string;
  action: string;
  timestamp?: string;
};

export async function recordFlightLog(payload: FlightLogPayload) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    console.warn("Supabase not configured. Flight log entry stored locally only:", payload);
    return { error: "Supabase not configured" } as const;
  }

  const { error } = await supabase.from("flight_logs").insert({
    actor: payload.actor,
    role_key: payload.roleKey,
    action: payload.action,
    timestamp: payload.timestamp ?? new Date().toISOString(),
  });

  if (error) {
    console.error("Failed to record flight log", error.message);
    return { error: error.message } as const;
  }

  return { success: true } as const;
}
