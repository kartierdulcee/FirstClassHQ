import { ExternalLink, FolderKanban, HardHat, MessageCircle, NotebookPen } from "lucide-react";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toolsCatalog } from "@/data/mock-data";

const iconMap = {
  slack: MessageCircle,
  drive: FolderKanban,
  crm: HardHat,
  linear: NotebookPen,
  notion: NotebookPen,
} as const;

export default function ToolsPage() {
  return (
    <section className="space-y-12">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
          Tools
        </p>
        <h1 className="text-3xl font-semibold text-white">Launch the right tool in two clicks.</h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Curate integrations and system links for your operators. Swap the URLs for your
          environment and deploy to Vercel for instant access.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-2 2xl:grid-cols-3">
        {toolsCatalog.map((tool) => {
          const Icon =
            iconMap[tool.icon as keyof typeof iconMap] ?? iconMap.linear;

          return (
            <Card
              key={tool.name}
              className="flex h-full flex-col justify-between border-blue-500/20 bg-[#020817]/90 transition hover:border-blue-400/60 hover:bg-blue-500/10"
            >
              <CardHeader className="flex-col items-start gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-blue-500/30 bg-blue-500/10">
                  <Icon className="h-5 w-5 text-blue-300" />
                </span>
                <div className="space-y-1">
                  <CardTitle>{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </div>
              </CardHeader>

              <Link
                href={tool.href}
                className="mt-6 flex items-center justify-between rounded-2xl border border-blue-500/30 px-4 py-3 text-sm text-neutral-200 transition-colors hover:border-blue-400 hover:text-white"
              >
                Open {tool.name}
                <ExternalLink className="h-4 w-4 text-blue-300" />
              </Link>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
