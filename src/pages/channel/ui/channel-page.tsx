import { Tv, MessageSquare } from "lucide-react";
import { Avatar, Badge, Typography } from "@/src/shared/ui";

export interface ChannelPageProps {
  username: string;
}

export function ChannelPage({ username }: ChannelPageProps) {
  return (
    <main className="flex flex-1 flex-col bg-bg-canvas lg:flex-row">
      <div className="flex flex-1 flex-col overflow-y-auto p-6">
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-card border border-border-subtle bg-bg-surface">
          <Tv className="h-icon-xl w-icon-xl text-icon-brand" />
          <Typography variant="body-md-strong" color="primary">
            Stream player placeholder ({username})
          </Typography>
          <Typography variant="caption" color="tertiary">
            HLS / OBS video feed will be mounted here
          </Typography>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-3">
            <Avatar alt={username} size="md" status="live" />
            <div>
              <div className="flex items-center gap-2">
                <Typography variant="heading-md" color="primary">
                  {username}
                </Typography>
                <Badge variant="live" size="sm">
                  LIVE
                </Badge>
              </div>
              <Typography variant="body-sm" color="secondary" className="mt-0.5">
                Channel page prototype — Rust Live
              </Typography>
            </div>
          </div>
        </div>
      </div>

      <aside className="flex h-[calc(100vh-3.5rem)] w-full shrink-0 flex-col border-t border-border-subtle bg-bg-surface lg:w-80 lg:border-t-0 lg:border-l">
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
          <MessageSquare className="h-icon-lg w-icon-lg text-icon-tertiary" />
          <Typography variant="body-sm" color="tertiary">
            WebSocket chat will appear here
          </Typography>
        </div>
      </aside>
    </main>
  );
}
