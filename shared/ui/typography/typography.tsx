import { ElementType, HTMLAttributes } from "react";

export type TypographyVariant =
  | "display-lg"
  | "display-md"
  | "heading-xl"
  | "heading-lg"
  | "heading-md"
  | "heading-sm"
  | "heading-xs"
  | "body-lg"
  | "body-lg-strong"
  | "body-md"
  | "body-md-strong"
  | "body-sm"
  | "body-sm-strong"
  | "label-lg"
  | "label-md"
  | "label-sm"
  | "caption"
  | "overline";

export type TypographyColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "placeholder"
  | "disabled"
  | "brand"
  | "danger"
  | "success"
  | "warning"
  | "live";

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  color?: TypographyColor;
  as?: ElementType;
}

const variantStyles: Record<TypographyVariant, string> = {
  // Display — заголовки героев и промо-экранов
  "display-lg": "text-4xl font-bold leading-tight tracking-tight",
  "display-md": "text-3xl font-bold leading-tight tracking-tight",

  // Heading — заголовки разделов, стримов и карточек
  "heading-xl": "text-2xl font-bold leading-snug tracking-tight",
  "heading-lg": "text-xl font-bold leading-snug tracking-tight",
  "heading-md": "text-lg font-semibold leading-snug",
  "heading-sm": "text-base font-semibold leading-normal",
  "heading-xs": "text-sm font-semibold leading-normal",

  // Body — основной текст, описания, сообщения в чате
  "body-lg": "text-base font-normal leading-relaxed",
  "body-lg-strong": "text-base font-semibold leading-relaxed",
  "body-md": "text-sm font-normal leading-normal",
  "body-md-strong": "text-sm font-semibold leading-normal",
  "body-sm": "text-xs font-normal leading-normal",
  "body-sm-strong": "text-xs font-semibold leading-normal",

  // Label — кнопки, табы, бейджи, ники
  "label-lg": "text-sm font-medium leading-none",
  "label-md": "text-xs font-medium leading-none",
  "label-sm": "text-[11px] font-medium leading-none",

  // Caption & Overline — метаданные, время в чате, подписи секций
  caption: "text-xs font-normal leading-normal",
  overline: "text-[11px] font-semibold uppercase leading-none tracking-wider",
};

const colorStyles: Record<TypographyColor, string> = {
  primary: "text-fg-primary",
  secondary: "text-fg-secondary",
  tertiary: "text-fg-tertiary",
  placeholder: "text-fg-placeholder",
  disabled: "text-fg-disabled",
  brand: "text-fg-brand",
  danger: "text-fg-danger",
  success: "text-fg-success",
  warning: "text-fg-warning",
  live: "text-fg-live",
};

const defaultTags: Record<TypographyVariant, ElementType> = {
  "display-lg": "h1",
  "display-md": "h1",
  "heading-xl": "h2",
  "heading-lg": "h2",
  "heading-md": "h3",
  "heading-sm": "h4",
  "heading-xs": "h5",
  "body-lg": "p",
  "body-lg-strong": "p",
  "body-md": "p",
  "body-md-strong": "p",
  "body-sm": "p",
  "body-sm-strong": "p",
  "label-lg": "span",
  "label-md": "span",
  "label-sm": "span",
  caption: "span",
  overline: "span",
};

export function Typography({
  variant = "body-md",
  color = "primary",
  as,
  className = "",
  children,
  ...props
}: TypographyProps) {
  const Component = as || defaultTags[variant];

  return (
    <Component
      className={`${variantStyles[variant]} ${colorStyles[color]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
