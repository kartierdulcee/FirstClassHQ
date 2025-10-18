import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  if (!hasClerk) {
    return (
      <div className="grid min-h-screen place-items-center bg-black px-4 text-white">
        <div className="max-w-md space-y-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
            First Class Head Quarters
          </p>
          <h1 className="text-3xl font-semibold">Add Clerk configuration</h1>
          <p className="text-sm text-neutral-400">
            Provide your Clerk publishable and secret keys in <code>.env.local</code> to enable the hosted sign-in experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen place-items-center bg-black px-4 text-white">
      <div className="space-y-6 text-center">
        <div>
          <div className="relative mx-auto w-fit overflow-hidden rounded-full px-6 py-2">
            <span className="pointer-events-none absolute -inset-full h-full w-[300%] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-75 blur-xl [animation:sweep_4s_linear_infinite]" />
            <h1 className="relative text-4xl font-semibold tracking-[0.12em] text-white drop-shadow-[0_15px_45px_rgba(37,99,235,0.35)] md:text-5xl">
              First Class Headquarters
            </h1>
          </div>
          <p className="mt-4 text-sm text-neutral-400">
            Sign in with your email to unlock the command center.
          </p>
        </div>
        <div className="flex justify-center">
          <SignIn
            appearance={{
              elements: {
                card: "bg-black/60 border border-neutral-900 backdrop-blur-xl",
                headerTitle: "text-white",
                headerSubtitle: "text-neutral-400",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
