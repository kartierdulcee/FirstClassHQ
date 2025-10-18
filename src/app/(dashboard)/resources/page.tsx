import { ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { resourceLibrary } from "@/data/mock-data";

export default function ResourcesPage() {
  return (
    <section className="space-y-12">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-neutral-500">
          Resources
        </p>
        <h1 className="text-3xl font-semibold text-white">Reference material, ready to deploy.</h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Link to scripts, templates, and knowledge bases from one control panel. Each entry can be
          synced to Supabase or external APIs for dynamic content.
        </p>
      </header>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Summary</TableHead>
            <TableHead className="w-32 text-right">Type</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {resourceLibrary.map((resource) => (
            <TableRow key={resource.title}>
              <TableCell className="font-medium">{resource.title}</TableCell>
              <TableCell className="text-neutral-300">{resource.description}</TableCell>
              <TableCell className="text-right">
                <Link
                  href={resource.href}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-300 transition hover:text-white"
                >
                  {resource.type}
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
