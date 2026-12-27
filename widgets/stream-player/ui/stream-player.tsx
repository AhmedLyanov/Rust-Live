"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { CheckCircle2, Heart, Maximize, Tv, Volume2, VolumeX } from "lucide-react";
import { Avatar, Badge, Button, Typography } from "@/shared/ui";

interface StreamPlayerProps {
  username: string;
  avatarUrl?: string;
  title: string;
  category: string;
  isLive: boolean;
  hlsUrl: string | null;
  followersCount: number;
}

export function StreamPlayer({
  username,
  avatarUrl,
  title,
  category,
  isLive,
  hlsUrl,
  followersCount,
}: StreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isFollowed, setIsFollowed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isLive || !hlsUrl) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ lowLatencyMode: true });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
      video.play().catch(() => {});
    }
  }, [isLive, hlsUrl]);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted((prev) => !prev);
  };

  const toggleFullscreen = () => {
    videoRef.current?.requestFullscreen?.();
  };

  return (
    <div className="flex flex-col">
      <div className="group relative aspect-video w-full overflow-hidden rounded-card border border-border-subtle bg-bg-surface-sunken">
        {isLive && hlsUrl ? (
          <video
            ref={videoRef}
            muted={isMuted}
            playsInline
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <Tv className="h-icon-xl w-icon-xl text-icon-tertiary" />
            <Typography variant="body-md-strong" color="primary">
              {username} is currently offline
            </Typography>
            <Typography variant="caption" color="tertiary">
              Start streaming in OBS Studio to go live
            </Typography>
          </div>
        )}

        {isLive && (
          <>
            <Badge variant="live" size="sm" className="absolute top-3 left-3">
              LIVE
            </Badge>

            <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between bg-gradient-to-t from-bg-canvas/90 to-transparent px-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <VolumeX className="h-icon-sm w-icon-sm text-icon-primary" />
                ) : (
                  <Volume2 className="h-icon-sm w-icon-sm text-icon-primary" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                aria-label="Fullscreen"
              >
                <Maximize className="h-icon-sm w-icon-sm text-icon-primary" />
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-border-subtle pb-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3">
          <Avatar
            src={avatarUrl}
            alt={username}
            size="md"
            status={isLive ? "live" : "offline"}
          />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Typography variant="heading-sm" color="primary">
                {username}
              </Typography>
              <CheckCircle2 className="h-icon-sm w-icon-sm text-icon-brand" />
            </div>

            <Typography variant="body-md" color="primary" className="mt-0.5 block">
              {title}
            </Typography>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Typography variant="label-md" color="brand">
                {category}
              </Typography>
              <Badge variant="neutral" size="sm">
                Rust Live
              </Badge>
            </div>
          </div>
        </div>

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

      <div className="mt-4 rounded-card border border-border-subtle bg-bg-surface p-4">
        <Typography variant="heading-xs" color="primary">
          About {username}
        </Typography>
        <Typography variant="caption" color="secondary" className="mt-1 block">
          {followersCount} followers
        </Typography>
      </div>
    </div>
  );
}
