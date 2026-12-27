"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Heart,
  Maximize,
  Pause,
  Play,
  Settings,
  Tv,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Avatar, Badge, Button, Typography } from "@/shared/ui";

interface StreamPlayerProps {
  username: string;
}

export function StreamPlayer({ username }: StreamPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="group relative aspect-video w-full overflow-hidden rounded-card border border-border-subtle bg-bg-surface">
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg-surface-sunken">
          <Tv className="h-icon-xl w-icon-xl text-icon-brand" />
          <Typography variant="body-md-strong" color="primary">
            {username} — Live Broadcast
          </Typography>
          <Typography variant="caption" color="tertiary">
            OBS / HLS stream will render here
          </Typography>
        </div>

        <Badge
          variant="live"
          size="sm"
          className="absolute top-3 left-3"
        >
          LIVE
        </Badge>


        <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between bg-gradient-to-t from-bg-canvas/90 to-transparent px-3">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-icon-sm w-icon-sm text-icon-primary" />
              ) : (
                <Play className="h-icon-sm w-icon-sm text-icon-primary" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <VolumeX className="h-icon-sm w-icon-sm text-icon-primary" />
              ) : (
                <Volume2 className="h-icon-sm w-icon-sm text-icon-primary" />
              )}
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Player settings">
              <Settings className="h-icon-sm w-icon-sm text-icon-primary" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Fullscreen">
              <Maximize className="h-icon-sm w-icon-sm text-icon-primary" />
            </Button>
          </div>
        </div>
      </div>


      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-border-subtle pb-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <Avatar alt={username} size="md" status="live" />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Typography variant="heading-sm" color="primary">
                {username}
              </Typography>
              <CheckCircle2 className="h-icon-sm w-icon-sm text-icon-brand" />
            </div>

            <Typography
              variant="body-md"
              color="primary"
              className="mt-0.5 block"
            >
              First stream of 2026! Song requests, coding & good vibes
            </Typography>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Typography variant="label-md" color="brand">
                Live Coding
              </Typography>
              <Badge variant="neutral" size="sm">
                English
              </Badge>
              <Badge variant="neutral" size="sm">
                Next.js
              </Badge>
              <Badge variant="neutral" size="sm">
                OBS
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <div className="flex items-center gap-2">
            <Button
              variant={isFollowed ? "secondary" : "primary"}
              size="md"
              onClick={() => setIsFollowed((prev) => !prev)}
            >
              <Heart
                className={`h-icon-sm w-icon-sm ${
                  isFollowed ? "fill-current text-fg-brand" : ""
                }`}
              />
              <span>{isFollowed ? "Following" : "Follow"}</span>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-fg-danger">
              <User className="h-icon-xs w-icon-xs" />
              <Typography variant="label-md" color="danger">
                1,284
              </Typography>
            </div>
            <Typography variant="caption" color="tertiary">
              02:14:35
            </Typography>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-card border border-border-subtle bg-bg-surface p-4">
        <Typography variant="heading-xs" color="primary">
          About {username}
        </Typography>
        <Typography variant="caption" color="secondary" className="mt-1 block">
          18.2K followers · Streaming since March 2024
        </Typography>
        <Typography variant="body-sm" color="secondary" className="mt-2 block">
          Welcome to the channel! Building full-stack projects, testing low-latency
          streams and chatting with the community.
        </Typography>
      </div>
    </div>
  );
}
