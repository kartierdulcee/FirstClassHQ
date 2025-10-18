"use client";

import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export function TopNav() {
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <header className="border-b border-neutral-900 bg-black/70 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-6">
        <Link
          href="/sop-library"
          className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-400"
        >
          First Class Headquarters
        </Link>

        <div className="flex items-center gap-3">
          {hasClerk ? (
            <UserButton appearance={{ elements: { userButtonAvatarBox: "h-8 w-8" } }} />
          ) : (
            <Link
              href="/sign-in"
              className="rounded-full border border-blue-500/60 px-4 py-2 text-xs font-medium uppercase tracking-widest text-neutral-200 transition hover:bg-blue-500/10 hover:text-white"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
