import type * as React from "react";
import { cn } from "@simple/app/_utils/logic";

const BASE_CLASSES =
  "inline-flex max-w-full items-center wrap-break-word rounded-base px-2.5 py-0.5 text-xs font-base transition-colors";

const VARIANT_CLASSES = {
  default: "border-2 border-border bg-main text-black dark:border-darkBorder",
  neutral: "border border-white/15 bg-white/5 text-gray-300",
} as const;

export type BrutalBadgeVariant = keyof typeof VARIANT_CLASSES;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BrutalBadgeVariant;
}

export function BrutalBadge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)}
      {...props}
    />
  );
}
