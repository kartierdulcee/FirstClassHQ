"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "outline";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: "sm" | "md" | "lg";
    href?: string;
  }
>;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-white hover:bg-blue-500/80 focus-visible:outline-blue-400",
  ghost:
    "bg-transparent text-neutral-200 hover:bg-blue-500/10 hover:text-white focus-visible:outline-blue-400",
  outline:
    "border border-blue-500/60 bg-black text-neutral-200 hover:border-blue-400 hover:bg-blue-500/10 focus-visible:outline-blue-400",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  href,
  ...props
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {props.children}
      </Link>
    );
  }

  return (
    <button
      className={baseClasses}
      {...props}
    />
  );
}
