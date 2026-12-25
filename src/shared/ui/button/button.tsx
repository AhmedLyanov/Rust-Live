import { ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors cursor-pointer disabled:bg-bg-disabled disabled:text-fg-disabled disabled:border-border-disabled disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-border-focus";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-bg-brand text-fg-on-brand hover:bg-bg-brand-hover active:bg-bg-brand-pressed",
    secondary:
      "bg-bg-surface-raised border border-border-default text-fg-primary hover:bg-bg-hover active:bg-bg-pressed",
    outline:
      "bg-transparent border border-border-strong text-fg-primary hover:bg-bg-hover active:bg-bg-pressed",
    ghost:
      "bg-transparent text-fg-secondary hover:bg-bg-hover hover:text-fg-primary active:bg-bg-pressed",
    danger:
      "bg-[#ff2d2e] text-fg-on-danger hover:opacity-90 active:opacity-80",
  };

  const sizes: Record<ButtonSize, string> = {
    xs: "h-control-xs px-2.5 text-xs",
    sm: "h-control-sm px-3 text-xs",
    md: "h-control-md px-4 text-sm",
    lg: "h-control-lg px-5 text-sm",
    icon: "h-control-md w-control-md p-0",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
