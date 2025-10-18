import { Button } from "@/components/ui/button";
import { sopLibrary } from "@/data/mock-data";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { RoleAwareSopLibrary } from "./role-aware-sop-library";
import type { Sop } from "@/types/sop";

async function loadSops(): Promise<Sop[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return sopLibrary;
  }

  const { data, error } = await supabase
    .from("sops")
    .select("id, title, description, checklist")
    .order("title", { ascending: true })
    .limit(50);

  if (error || !data) {
    console.warn("Falling back to static SOP data:", error?.message);
    return sopLibrary;
  }

  return data.map((item) => ({
    id: item.id ?? crypto.randomUUID(),
    title: item.title ?? "Untitled SOP",
    description:
      item.description ??
      "Add a description in Supabase to see it reflected here.",
    checklist: Array.isArray(item.checklist)
      ? (item.checklist as string[])
      : sopLibrary[0].checklist,
  }));
}

export default async function SopLibraryPage() {
  const sops = await loadSops();

  return (
    <section className="space-y-12">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
            SOP Library
          </p>
          <h1 className="text-3xl font-semibold text-white">
            Every playbook in one command center.
          </h1>
          <p className="max-w-2xl text-sm text-neutral-400">
            Publish, iterate, and share SOPs with the team in minutes. Connect this view to your
            Supabase project for live data.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" href="/sop-library/templates">
            View templates
          </Button>
          <Button size="sm" href="/sop-library?create=true">
            New SOP
          </Button>
        </div>
      </div>

      <RoleAwareSopLibrary sops={sops} />
    </section>
  );
}
