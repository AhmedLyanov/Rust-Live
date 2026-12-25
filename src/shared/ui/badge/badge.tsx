import { HTMLAttributes } from "react";

export type BadgeSize = "sm" | "md";
export type BadgeVariant =
  | "live"
  | "brand"
  | "neutral"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "accent";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  size?: BadgeSize;
  variant?: BadgeVariant;
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: "h-4 px-1.5 text-[10px]",
  md: "h-5 px-2 text-[11px]",
};

const variantStyles: Record<BadgeVariant, string> = {
  live: "bg-fg-live text-fg-on-live font-bold",
  brand: "bg-bg-brand text-fg-on-brand font-bold",
  neutral:
    "bg-bg-surface-raised border border-border-default text-fg-secondary font-semibold",
  success:
    "bg-bg-surface-raised border border-border-success text-fg-success font-semibold",
  danger:
    "bg-bg-surface-raised border border-border-danger text-fg-danger font-semibold",
  warning:
    "bg-bg-surface-raised border border-border-warning text-fg-warning font-semibold",
  info: "bg-bg-surface-raised border border-border-default text-fg-info font-semibold",
  accent:
    "bg-bg-surface-raised border border-border-default text-fg-accent font-semibold",
};

export function Badge({
  size = "md",
  variant = "neutral",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-badge uppercase leading-none tracking-wider select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
