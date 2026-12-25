"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Button, Typography } from "@/src/shared/ui";

interface RecommendedChannel {
  id: string;
  username: string;
  category: string;
  viewers: number;
  isLive: boolean;
  avatarBg: string;
}

const MOCK_CHANNELS: RecommendedChannel[] = [
  { id: "1", username: "BrittanyCorp", category: "Call of Duty: Warzone", viewers: 26, isLive: true, avatarBg: "bg-emerald-700" },
  { id: "2", username: "uhmaayyze", category: "Live Music", viewers: 68, isLive: true, avatarBg: "bg-indigo-700" },
  { id: "3", username: "Syztmz", category: "Live Coding", viewers: 5973, isLive: true, avatarBg: "bg-amber-700" },
  { id: "4", username: "Grizlow", category: "Tanks Blitz", viewers: 43, isLive: true, avatarBg: "bg-cyan-700" },
  { id: "5", username: "BruceDropEmOff", category: "EA Sports FC 24", viewers: 5272, isLive: true, avatarBg: "bg-rose-700" },
  { id: "6", username: "Magica", category: "VTubers", viewers: 38, isLive: true, avatarBg: "bg-purple-700" },
  { id: "7", username: "LosPollosTV", category: "Just Chatting", viewers: 3253, isLive: true, avatarBg: "bg-orange-700" },
  { id: "8", username: "AdinRoss", category: "Offline", viewers: 0, isLive: false, avatarBg: "bg-zinc-700" },
  { id: "9", username: "ALYB0BA", category: "Offline", viewers: 0, isLive: false, avatarBg: "bg-zinc-700" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleChannels = showAll ? MOCK_CHANNELS : MOCK_CHANNELS.slice(0, 7);

  return (
    <aside
      className={`sticky top-14 flex h-[calc(100vh-3.5rem)] shrink-0 flex-col border-r border-border-subtle bg-bg-surface transition-all duration-200 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      {/* Шапка сайдбара с кнопкой сворачивания */}
      <div
        className={`flex h-11 items-center px-3 ${
          collapsed ? "justify-center" : "justify-end"
        }`}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label="Toggle sidebar"
        >
          <Menu className="h-icon-sm w-icon-sm text-icon-secondary" />
        </Button>
      </div>

      {/* Заголовок секции RECOMMENDED */}
      {!collapsed && (
        <div className="mb-1 flex items-center justify-between px-3 py-1.5">
          <Typography variant="overline" color="tertiary">
            Recommended
          </Typography>
          <ChevronDown className="h-icon-xs w-icon-xs text-icon-tertiary" />
        </div>
      )}

      {/* Список каналов */}
      <div className="flex-1 overflow-y-auto px-1.5">
        <div className="flex flex-col gap-0.5">
          {visibleChannels.map((channel) => (
            <Link
              key={channel.id}
              href={`/${channel.username}`}
              title={`${channel.username} — ${channel.category}`}
              className={`flex items-center rounded-control p-1.5 transition-colors hover:bg-bg-hover ${
                collapsed ? "justify-center" : "justify-between gap-2.5"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {/* Временный хардкод Avatar (потом заменим на компонент из shared/ui) */}
                <div
                  className={`relative flex h-avatar-xs w-avatar-xs shrink-0 items-center justify-center rounded-avatar text-xs font-bold text-fg-primary ${
                    channel.avatarBg
                  } ${
                    channel.isLive
                      ? "ring-2 ring-fg-live ring-offset-1 ring-offset-bg-surface"
                      : "opacity-60"
                  }`}
                >
                  {channel.username.slice(0, 2).toUpperCase()}
                </div>

                {/* Ник и категория */}
                {!collapsed && (
                  <div className="min-w-0 flex-1">
                    <Typography
                      variant="label-lg"
                      color={channel.isLive ? "primary" : "tertiary"}
                      className="block truncate"
                    >
                      {channel.username}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="tertiary"
                      className="mt-0.5 block truncate"
                    >
                      {channel.category}
                    </Typography>
                  </div>
                )}
              </div>

              {/* Справа: зеленая точка и зрители / Offline */}
              {!collapsed && (
                <div className="shrink-0">
                  {channel.isLive ? (
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-pill bg-fg-live" />
                      <Typography variant="caption" color="secondary">
                        {channel.viewers.toLocaleString("en-US")}
                      </Typography>
                    </div>
                  ) : (
                    <Typography variant="caption" color="tertiary">
                      Offline
                    </Typography>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Кнопка Show more / Show less */}
        {!collapsed && MOCK_CHANNELS.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-2 px-2 py-1.5 text-left transition-colors hover:opacity-80 cursor-pointer"
          >
            <Typography variant="label-md" color="brand">
              {showAll ? "Show less" : "Show more"}
            </Typography>
          </button>
        )}
      </div>
    </aside>
  );
}
