"use client";

import Link from "next/link";
import { useState } from "react";
import { Gamepad2 } from "lucide-react";
import { Badge, Typography } from "@/shared/ui";
import { Category } from "../model/types";

export interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/?category=${encodeURIComponent(category.title)}`}
      className="group flex flex-col gap-2"
    >
      {/* Вертикальная обложка 3:4 */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-thumbnail border border-border-subtle bg-bg-surface-raised transition-transform duration-200">
        {category.coverUrl && !imgError ? (
          <img
            src={category.coverUrl}
            alt={category.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg-surface-sunken p-4 text-center">
            <Gamepad2 className="h-icon-xl w-icon-xl text-icon-tertiary" />
            <Typography variant="caption" color="tertiary">
              {category.title}
            </Typography>
          </div>
        )}
      </div>

      {/* Название, зрители и бейдж тега */}
      <div className="flex flex-col items-start">
        <Typography
          variant="body-sm-strong"
          color="primary"
          className="block w-full truncate transition-colors group-hover:text-fg-brand"
        >
          {category.title}
        </Typography>

        <div className="mt-1 flex items-center gap-1.5">
          <span className="h-2 w-2 shrink-0 rounded-pill bg-fg-live" />
          <Typography variant="caption" color="secondary">
            {category.viewers} {category.viewers === 1 ? "live stream" : "live streams"}
          </Typography>
        </div>

        <Badge variant="neutral" size="sm" className="mt-1.5">
          {category.tag}
        </Badge>
      </div>
    </Link>
  );
}
