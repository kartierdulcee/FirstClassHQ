import type { PropsWithChildren, TableHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type RootProps = PropsWithChildren<{
  className?: string;
}>;

export function Table({ className, children }: RootProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-blue-500/20 bg-[#020817]/90">
      <table className={cn("w-full border-collapse", className)}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({
  className,
  children,
}: PropsWithChildren<TableHTMLAttributes<HTMLTableSectionElement>>) {
  return (
    <thead
      className={cn("bg-[#031026] text-left text-xs uppercase text-neutral-300", className)}
    >
      {children}
    </thead>
  );
}

export function TableBody({
  className,
  children,
}: PropsWithChildren<TableHTMLAttributes<HTMLTableSectionElement>>) {
  return <tbody className={cn("text-sm", className)}>{children}</tbody>;
}

export function TableRow({
  className,
  children,
}: PropsWithChildren<TableHTMLAttributes<HTMLTableRowElement>>) {
  return (
    <tr className={cn("border-b border-blue-500/15 hover:bg-blue-500/10", className)}>
      {children}
    </tr>
  );
}

export function TableHead({
  className,
  children,
}: PropsWithChildren<TableHTMLAttributes<HTMLTableCellElement>>) {
  return (
    <th className={cn("px-6 py-4 font-semibold tracking-wide text-neutral-200", className)}>
      {children}
    </th>
  );
}

export function TableCell({
  className,
  children,
}: PropsWithChildren<TableHTMLAttributes<HTMLTableCellElement>>) {
  return <td className={cn("px-6 py-4 align-top text-neutral-200", className)}>{children}</td>;
}
