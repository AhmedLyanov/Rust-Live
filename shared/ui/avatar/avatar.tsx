"use client";

import { useState } from "react";
import { User } from "lucide-react";

export type AvatarSize = "2xs" | "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "none" | "live" | "online" | "offline";

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  "2xs": "h-avatar-2xs w-avatar-2xs",
  xs: "h-avatar-xs w-avatar-xs",
  sm: "h-avatar-sm w-avatar-sm",
  md: "h-avatar-md w-avatar-md",
  lg: "h-avatar-lg w-avatar-lg",
  xl: "h-avatar-xl w-avatar-xl",
};

const iconSizes: Record<AvatarSize, string> = {
  "2xs": "h-icon-xs w-icon-xs",
  xs: "h-icon-sm w-icon-sm",
  sm: "h-icon-md w-icon-md",
  md: "h-icon-lg w-icon-lg",
  lg: "h-icon-xl w-icon-xl",
  xl: "h-icon-xl w-icon-xl",
};

const dotSizes: Record<AvatarSize, string> = {
  "2xs": "h-1.5 w-1.5",
  xs: "h-2 w-2",
  sm: "h-2.5 w-2.5",
  md: "h-3 w-3",
  lg: "h-3.5 w-3.5",
  xl: "h-4 w-4",
};

export function Avatar({
  src,
  alt,
  size = "xs",
  status = "none",
  className = "",
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  const ringClass =
    status === "live"
      ? "ring-2 ring-fg-live ring-offset-2 ring-offset-bg-surface"
      : "ring-1 ring-border-default";

  return (
    <div className={`relative inline-flex shrink-0 select-none ${className}`}>
      <div
        className={`flex items-center justify-center overflow-hidden rounded-avatar bg-bg-surface-raised ${sizeStyles[size]} ${ringClass} ${
          status === "offline" ? "opacity-65" : ""
        }`}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <User className={`${iconSizes[size]} text-icon-tertiary`} />
        )}
      </div>

      {(status === "online" || status === "offline") && (
        <span
          aria-label={status}
          className={`absolute right-0 bottom-0 rounded-pill ring-2 ring-bg-surface ${
            dotSizes[size]
          } ${status === "online" ? "bg-fg-success" : "bg-fg-disabled"}`}
        />
      )}
    </div>
  );
}
