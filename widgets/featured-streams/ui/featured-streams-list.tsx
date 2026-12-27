"use client";

import { useState } from "react";
import { ChevronDown, Radio } from "lucide-react";
import { Typography } from "@/shared/ui";
import { StreamCard, type Stream } from "@/entities/stream";

interface FeaturedStreamsListProps {
  streams: Stream[];
}

export function FeaturedStreamsList({ streams }: FeaturedStreamsListProps) {
  const [expanded, setExpanded] = useState(false);

  if (streams.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-card border border-border-subtle bg-bg-surface py-12 text-center">
        <Radio className="h-icon-lg w-icon-lg text-icon-tertiary" />
        <Typography variant="body-md-strong" color="primary">
          No live streams right now
        </Typography>
        <Typography variant="caption" color="tertiary">
          Go to Creator Dashboard and start streaming via OBS!
        </Typography>
      </div>
    );
  }

  const visibleStreams = expanded ? streams : streams.slice(0, 3);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleStreams.map((stream) => (
          <StreamCard key={stream.id} stream={stream} />
        ))}
      </div>

      {streams.length > 3 && (
        <div className="relative my-2 flex items-center justify-center">
          <div className="h-px w-full bg-border-subtle" />
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="absolute inline-flex cursor-pointer items-center gap-1 rounded-pill bg-bg-canvas px-3 py-1 text-xs font-medium text-fg-secondary transition-colors hover:text-fg-primary"
          >
            <span>{expanded ? "Show less" : "Show more"}</span>
            <ChevronDown
              className={`h-icon-xs w-icon-xs transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </>
  );
}
