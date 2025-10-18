"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookCopy,
  Gauge,
  LinkIcon,
  LibraryBig,
  Settings2,
  ScrollText,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { primaryNav } from "@/config/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const navIcons = {
    "SOP Library": LibraryBig,
    Tools: Settings2,
    Team: Users,
    KPI: Gauge,
    Resources: LinkIcon,
    "Flight Log": ScrollText,
  };

  return (
    <aside className="hidden w-64 flex-shrink-0 flex-col gap-5 border-r border-blue-500/20 bg-transparent px-4 py-10 text-sm text-neutral-200 md:flex lg:px-6">
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-300">
          Navigation
        </p>
        <nav className="space-y-2">
          {primaryNav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = navIcons[item.label as keyof typeof navIcons] ?? BookCopy;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 transition-colors",
                  "hover:border-blue-400 hover:bg-blue-500/10 hover:text-white",
                  isActive
                    ? "border-blue-500/60 bg-blue-500/10 text-white shadow-[0_15px_40px_-35px_rgba(37,99,235,0.9)]"
                    : "text-neutral-300",
                )}
              >
                <Icon className="h-4 w-4 text-blue-300" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
