import type { RoleKey } from "./roles";

const allowedRoles: RoleKey[] = [
  "captain",
  "first_officer",
  "flight_engineer",
  "ground_crew",
  "air_traffic_control",
  "flight_attendant",
];

export const clerkRoleAssignments: Record<string, RoleKey> = {
  // Example mapping based on provided screenshot
  "user_34Ex...bHn2qj7WD": "captain",
};

export function resolveRoleForUser(
  userId: string | undefined,
  fallback?: string | null,
): RoleKey {
  if (userId && clerkRoleAssignments[userId]) {
    return clerkRoleAssignments[userId];
  }

  if (fallback) {
    const normalized = fallback.toLowerCase().replace(/[\s-]+/g, "_") as RoleKey;
    if (allowedRoles.includes(normalized)) {
      return normalized;
    }
  }

  return "captain";
}
