import * as React from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "purple" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "nb-btn nb-btn-primary",
  secondary: "nb-btn nb-btn-secondary",
  purple: "nb-btn nb-btn-purple",
  danger: "nb-btn bg-danger text-white",
  ghost: "inline-flex items-center justify-center gap-2 border-2 border-transparent px-3 py-2 font-semibold hover:border-border hover:bg-accent-yellow/30",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={cn(variants[variant], sizes[size], className)} {...props} />;
}
