"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Typography } from "@/src/shared/ui";
import { StreamCard, type Stream } from "@/src/entities/stream";

const MOCK_STREAMS: Stream[] = [
  {
    id: "1",
    username: "BrittanyCorp",
    title: "PARTNER PHASE 2 — BUILD EACH OTHER UP",
    category: "Call of Duty",
    viewers: 26,
    tags: ["English", "18+"],
    isLive: true,
  },
  {
    id: "2",
    username: "colleendounceymusic",
    title: "First stream of 2026! Song requests & vibes",
    category: "Live Music",
    viewers: 11,
    tags: ["English", "Music"],
    isLive: true,
  },
  {
    id: "3",
    username: "uhmaayyze",
    title: "First-class music & late night coding session",
    category: "Live Coding",
    viewers: 68,
    tags: ["Next.js", "TypeScript"],
    isLive: true,
  },
  {
    id: "4",
    username: "Grizlow",
    title: "Ranked grind to top 100 — no tilt today",
    category: "Tanks Blitz",
    viewers: 43,
    tags: ["RU", "Ranked"],
    isLive: true,
  },
  {
    id: "5",
    username: "nightowl_dev",
    title: "Rust + WebAssembly: porting a game engine live",
    category: "Live Coding",
    viewers: 154,
    tags: ["Rust", "WASM"],
    isLive: true,
  },
  {
    id: "6",
    username: "pixelmancer",
    title: "Speedrunning Elden Ring DLC — any% no hit run",
    category: "Elden Ring",
    viewers: 892,
    tags: ["English", "Speedrun"],
    isLive: true,
  },
  {
    id: "7",
    username: "lofi_kat",
    title: "Chill beats to study / relax to — late night session",
    category: "Live Music",
    viewers: 237,
    tags: ["Lofi", "Chill"],
    isLive: true,
  },
  {
    id: "8",
    username: "cs2_pro_clutch",
    title: "FACEIT lvl 10 grind — watching demos & taking questions",
    category: "Counter-Strike 2",
    viewers: 412,
    tags: ["English", "FPS"],
    isLive: true,
  },
  {
    id: "9",
    username: "artbyvera",
    title: "Digital painting: cyberpunk cityscape timelapse",
    category: "Art",
    viewers: 54,
    tags: ["Art", "Cyberpunk"],
    isLive: true,
  },
  {
    id: "10",
    username: "rust_live_official",
    title: "Rust Live community town hall — Q&A and updates",
    category: "Just Chatting",
    viewers: 320,
    tags: ["Community", "RU"],
    isLive: true,
  },
];

export function FeaturedStreams() {
  const [expanded, setExpanded] = useState(false);
  const visibleStreams = expanded
    ? MOCK_STREAMS
    : MOCK_STREAMS.slice(0, 6);

  return (
    <section className="flex flex-col gap-4">
      <Typography variant="heading-md" color="primary">
        Featured Streams
      </Typography>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleStreams.map((stream, idx) => (
          <StreamCard key={`${stream.id}-${idx}`} stream={stream} />
        ))}
      </div>

      {/* Разделитель с кнопкой Show more как на макете */}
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
    </section>
  );
}