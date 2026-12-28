"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Avatar, Button, Typography } from "@/shared/ui";
import type { SidebarChannel } from "@/entities/user";

interface SidebarClientProps {
  channels: SidebarChannel[];
}

export function SidebarClient({ channels }: SidebarClientProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleChannels = showAll ? channels : channels.slice(0, 7);

  return (
    <aside
      className={`sticky top-14 flex h-[calc(100vh-3.5rem)] shrink-0 flex-col border-r border-border-subtle bg-bg-surface transition-all duration-200 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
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

      {!collapsed && (
        <div className="mb-1 flex items-center justify-between px-3 py-1.5">
          <Typography variant="overline" color="tertiary">
            Following
          </Typography>
          <ChevronDown className="h-icon-xs w-icon-xs text-icon-tertiary" />
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-1.5">
        {visibleChannels.length === 0 ? (
          !collapsed && (
            <div className="px-2 py-3">
              <Typography variant="caption" color="tertiary">
                No followed channels yet
              </Typography>
            </div>
          )
        ) : (
          <div className="flex flex-col gap-0.5">
            {visibleChannels.map((channel) => (
              <Link
                key={channel.id}
                href={`/${channel.username}`}
                title={`${channel.username} — ${channel.isLive ? channel.category : "Offline"}`}
                className={`flex items-center rounded-control p-1.5 transition-colors hover:bg-bg-hover ${
                  collapsed ? "justify-center" : "justify-between gap-2.5"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar
                    src={channel.avatarUrl}
                    alt={channel.username}
                    size="xs"
                    status={channel.isLive ? "live" : "offline"}
                  />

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
                        {channel.isLive ? channel.category : "Offline"}
                      </Typography>
                    </div>
                  )}
                </div>

                {!collapsed && (
                  <div className="shrink-0">
                    {channel.isLive ? (
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-pill bg-fg-live" />
                        <Typography variant="caption" color="secondary">
                          LIVE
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
        )}

        {!collapsed && channels.length > 7 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-2 cursor-pointer px-2 py-1.5 text-left transition-colors hover:opacity-80"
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
