import { notFound } from "next/navigation";
import { db } from "@/shared/api/db";
import { StreamPlayer } from "@/widgets/stream-player";
import { LiveChat } from "@/widgets/live-chat";

export interface ChannelPageProps {
  username: string;
}

export async function ChannelPage({ username }: ChannelPageProps) {
  const user = await db.user.findUnique({
    where: { username },
    include: {
      stream: true,
      _count: { select: { followedBy: true } },
    },
  });

  if (!user || !user.stream) {
    notFound();
  }

  const hlsUrl = user.stream.streamKey
    ? `http://localhost:8888/live/${user.stream.streamKey}/index.m3u8`
    : null;

  return (
    <main className="flex flex-1 flex-col bg-bg-canvas lg:flex-row">
      <div className="flex-1 p-6">
        <StreamPlayer
          username={user.username}
          avatarUrl={user.imageUrl ?? undefined}
          title={user.stream.title}
          category={user.stream.category}
          isLive={user.stream.isLive}
          hlsUrl={hlsUrl}
          followersCount={user._count.followedBy}
        />
      </div>
      <LiveChat />
    </main>
  );
}
