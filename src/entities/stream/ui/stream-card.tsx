"use client";

import Link from "next/link";
import { useState } from "react";
import { Tv } from "lucide-react";
import { Avatar, Badge, Typography } from "@/src/shared/ui";
import { Stream } from "../model/types";

export interface StreamCardProps {
  stream: Stream;
}

export function StreamCard({ stream }: StreamCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href={`/${stream.username}`} className="group flex flex-col gap-2.5">
      {/* Превью трансляции 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden rounded-thumbnail border border-border-subtle bg-bg-surface-raised transition-transform duration-200 ">
        {stream.thumbnailUrl && !imgError ? (
          <img
            src={stream.thumbnailUrl}
            alt={stream.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-bg-surface-sunken">
            <Tv className="h-icon-lg w-icon-lg text-icon-tertiary" />
            <Typography variant="caption" color="tertiary">
              No preview
            </Typography>
          </div>
        )}

        {/* Бейдж LIVE слева сверху */}
        {stream.isLive && (
          <Badge
            variant="live"
            size="sm"
            className="absolute top-2.5 left-2.5"
          >
            LIVE
          </Badge>
        )}

        {/* Счетчик зрителей справа сверху */}
        <span className="absolute top-2.5 right-2.5 rounded-badge bg-bg-scrim px-2 py-0.5 text-[11px] font-medium text-fg-primary backdrop-blur-xs">
          {stream.viewers.toLocaleString("en-US")} viewers
        </span>
      </div>

      {/* Нижний блок: Аватар + Название + Ник + Теги */}
      <div className="flex items-start gap-2.5">
        <Avatar
          src={stream.avatarUrl}
          alt={stream.username}
          size="xs"
          status={stream.isLive ? "live" : "none"}
        />

        <div className="min-w-0 flex-1">
          <Typography
            variant="body-md-strong"
            color="primary"
            className="block truncate transition-colors group-hover:text-fg-brand"
          >
            {stream.title}
          </Typography>

          <Typography
            variant="caption"
            color="secondary"
            className="mt-0.5 block truncate"
          >
            {stream.username}
          </Typography>

          {/* Категория и теги */}
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="rounded-badge bg-bg-surface-raised px-2 py-0.5 text-[11px] font-medium text-fg-secondary">
              {stream.category}
            </span>
            {stream.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-badge bg-bg-surface-raised px-2 py-0.5 text-[11px] font-medium text-fg-tertiary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
