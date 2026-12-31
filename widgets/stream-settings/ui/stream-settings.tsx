"use client";

import { useState } from "react";
import { Badge, Typography } from "@/shared/ui";
import { ObsConfigCard } from "./obs-config-card";
import { ThumbnailCard } from "./thumbnail-card";
import { StreamInfoForm } from "./stream-info-form";
import { StreamPreviewAside } from "./stream-preview-aside";

interface StreamSettingsProps {
  username: string;
  avatarUrl?: string;
  initialTitle: string;
  initialCategory: string;
  initialStreamKey: string | null;
  initialThumbnailUrl: string | null;
  isLive: boolean;
}

export function StreamSettings({
  username,
  avatarUrl,
  initialTitle,
  initialCategory,
  initialStreamKey,
  initialThumbnailUrl,
  isLive,
}: StreamSettingsProps) {
  const [title, setTitle] = useState(initialTitle);
  const [category, setCategory] = useState(initialCategory);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(
    initialThumbnailUrl,
  );

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <Typography variant="heading-lg" color="primary">
            Creator Dashboard
          </Typography>
          <Typography variant="body-sm" color="secondary" className="mt-1 block">
            Manage your stream details and OBS Studio connection keys
          </Typography>
        </div>

        <Badge variant={isLive ? "live" : "neutral"} size="md">
          {isLive ? "LIVE NOW" : "OFFLINE"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="flex flex-col gap-6">
          <ObsConfigCard initialStreamKey={initialStreamKey} />
          <ThumbnailCard
            thumbnailUrl={thumbnailUrl}
            onThumbnailChange={setThumbnailUrl}
          />
          <StreamInfoForm
            username={username}
            title={title}
            category={category}
            onTitleChange={setTitle}
            onCategoryChange={setCategory}
          />
        </div>

        <StreamPreviewAside
          username={username}
          avatarUrl={avatarUrl}
          title={title}
          category={category}
          thumbnailUrl={thumbnailUrl}
        />
      </div>
    </div>
  );
}
