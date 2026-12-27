import { StreamPlayer } from "@/widgets/stream-player";
import { LiveChat } from "@/widgets/live-chat";

export interface ChannelPageProps {
  username: string;
}

export function ChannelPage({ username }: ChannelPageProps) {
  return (
    <main className="flex flex-1 flex-col bg-bg-canvas lg:flex-row">
      <div className="flex-1 p-6">
        <StreamPlayer username={username} />
      </div>
      <LiveChat />
    </main>
  );
}
