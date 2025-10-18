import { NextRequest, NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";
import { resolveRole } from "@/config/roles";

type ParamsPromise = Promise<{ userId: string }>;

export async function POST(request: NextRequest, context: { params: ParamsPromise }) {
  const hasClerkEnv =
    Boolean(process.env.CLERK_SECRET_KEY) &&
    Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  if (!hasClerkEnv) {
    return NextResponse.json(
      {
        error:
          "Clerk environment variables are missing. Set CLERK_SECRET_KEY and NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY before updating roles.",
      },
      { status: 500 },
    );
  }

  const { role = "captain" } = await request.json().catch(() => ({}));
  const { userId } = await context.params;
  const definition = resolveRole(role);

  try {
    const client = await clerkClient();
    await client.users.updateUser(userId, {
      publicMetadata: { role: definition.key },
    });

    return NextResponse.json({
      userId,
      role: definition.key,
      message: `Assigned ${definition.name} role.`,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Unable to assign role. Check that the user ID exists and the API key has access.",
        details: (error as Error).message,
      },
      { status: 500 },
    );
  }
}
