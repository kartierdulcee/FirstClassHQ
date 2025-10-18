import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { embeddedDashboards } from "@/data/mock-data";

export default function KpiPage() {
  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">KPI</p>
        <h1 className="text-3xl font-semibold text-white">
          Live dashboards for the frontline.
        </h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Embed Google Sheets, Notion dashboards, or Supabase charts. Replace the URLs below with
          your production assets to keep the team aligned in real time.
        </p>
      </header>

      <div className="grid gap-6 xl:grid-cols-2">
        {embeddedDashboards.map((dashboard) => (
          <Card key={dashboard.title} className="space-y-4 border-neutral-900">
            <CardHeader className="flex-col items-start gap-3">
              <div>
                <CardTitle>{dashboard.title}</CardTitle>
                <CardDescription>{dashboard.description}</CardDescription>
              </div>
              <Link
                href={dashboard.embedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 transition hover:text-white"
              >
                Open source view
                <ExternalLink className="h-3 w-3" />
              </Link>
            </CardHeader>
            <div className="overflow-hidden rounded-2xl border border-neutral-900">
              <iframe
                src={dashboard.embedUrl}
                title={dashboard.title}
                className="h-[320px] w-full border-0 bg-black"
                loading="lazy"
              />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
