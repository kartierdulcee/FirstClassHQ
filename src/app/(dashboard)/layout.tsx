import type { ReactNode } from "react";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import { TopNav } from "@/components/layout/top-nav";
import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  if (!hasClerk) {
    return (
      <div className="flex min-h-screen flex-col bg-black text-white">
        <TopNav />
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 gap-8 px-4 py-10 lg:px-10">
          <Sidebar />
          <main className="flex-1 space-y-12">
            <div className="rounded-3xl border border-blue-500/20 bg-[#020817]/90 p-6 text-sm text-neutral-200">
              <p className="font-semibold text-white">Authentication disabled</p>
              <p className="mt-2">
                Add your Clerk keys to <code>.env.local</code> to enable sign-in, team management, and protected routes. The dashboard is currently running in demo mode for local previews.
              </p>
            </div>
            {children}
          </main>
        </div>
      </div>
    );
  }

  return (
    <>
      <SignedIn>
        <div className="flex min-h-screen flex-col bg-black text-white">
          <TopNav />
          <div className="mx-auto flex w-full max-w-[1400px] flex-1 gap-8 px-4 py-10 lg:px-10">
            <Sidebar />
            <main className="flex-1 space-y-12">{children}</main>
          </div>
        </div>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
