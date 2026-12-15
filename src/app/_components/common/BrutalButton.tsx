import * as React from "react";
import { cn } from "@simple/app/_utils/logic";

const BASE_CLASSES =
  "inline-flex items-center justify-center whitespace-nowrap rounded-base text-sm font-base text-text ring-offset-white transition-[transform,box-shadow,background-color,color] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES = {
  default:
    "bg-main border-2 border-border dark:border-darkBorder shadow-light dark:shadow-dark hover:translate-x-1 hover:translate-y-1 hover:shadow-none dark:hover:shadow-none",
  noShadow: "bg-main border-2 border-border dark:border-darkBorder",
  link: "underline-offset-4 text-text dark:text-darkText hover:underline",
  neutral:
    "bg-white dark:bg-darkBg dark:text-darkText border-2 border-border dark:border-darkBorder shadow-light dark:shadow-dark hover:translate-x-1 hover:translate-y-1 hover:shadow-none dark:hover:shadow-none",
  reverse:
    "bg-main border-2 border-border dark:border-darkBorder hover:-translate-x-1 hover:-translate-y-1 hover:shadow-light dark:hover:shadow-dark",
} as const;

const SIZE_CLASSES = {
  default: "h-10 px-4 py-2",
  sm: "h-9 px-3",
  lg: "h-11 px-8",
  icon: "h-10 w-10",
} as const;

export type BrutalButtonVariant = keyof typeof VARIANT_CLASSES;
export type BrutalButtonSize = keyof typeof SIZE_CLASSES;

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: BrutalButtonVariant;
  size?: BrutalButtonSize;
  className?: string;
} = {}) {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BrutalButtonVariant;
  size?: BrutalButtonSize;
}

const BrutalButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  ),
);
BrutalButton.displayName = "BrutalButton";

export { BrutalButton };
