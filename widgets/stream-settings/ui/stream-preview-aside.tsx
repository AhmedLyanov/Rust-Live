"use client";

import { MonitorPlay } from "lucide-react";
import { Typography } from "@/shared/ui";
import { StreamCard } from "@/entities/stream";

interface StreamPreviewAsideProps {
  username: string;
  avatarUrl?: string;
  title: string;
  category: string;
  thumbnailUrl: string | null;
}

export function StreamPreviewAside({
  username,
  avatarUrl,
  title,
  category,
  thumbnailUrl,
}: StreamPreviewAsideProps) {
  return (
    <aside className="flex flex-col gap-4 rounded-card border border-border-default bg-bg-surface p-6 lg:sticky lg:top-20">
      <div className="flex items-center gap-2">
        <MonitorPlay className="h-icon-sm w-icon-sm text-icon-brand" />
        <Typography variant="heading-xs" color="primary">
          Card Preview
        </Typography>
      </div>

      <StreamCard
        stream={{
          id: "preview",
          username,
          avatarUrl,
          title: title.trim() || `${username}'s stream`,
          category: category.trim() || "Just Chatting",
          thumbnailUrl: thumbnailUrl ?? undefined,
          viewers: 1,
          tags: ["Rust Live"],
          isLive: true,
        }}
      />
    </aside>
  );
}
