import { notFound } from "next/navigation";
import { db } from "@/shared/api/db";
import { syncCurrentUser } from "@/entities/user/server";
import { StreamPlayer } from "@/widgets/stream-player";
import { LiveChat } from "@/widgets/live-chat";

export interface ChannelPageProps {
  username: string;
}

export async function ChannelPage({ username }: ChannelPageProps) {
  const [channelUser, currentUser] = await Promise.all([
    db.user.findUnique({
      where: { username },
      include: {
        stream: true,
        _count: { select: { followedBy: true } },
      },
    }),
    syncCurrentUser(),
  ]);

  if (!channelUser || !channelUser.stream) {
    notFound();
  }

  const isOwnChannel = currentUser?.id === channelUser.id;

  const existingFollow =
    currentUser && !isOwnChannel
      ? await db.follow.findUnique({
          where: {
            followerId_followingId: {
              followerId: currentUser.id,
              followingId: channelUser.id,
            },
          },
        })
      : null;

  const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL || "http://localhost:8888";
  const hlsUrl = channelUser.stream.streamKey
    ? `${mediaUrl}/live/${channelUser.stream.streamKey}/index.m3u8`
    : null;

  return (
    <main className="flex flex-1 flex-col bg-bg-canvas lg:flex-row">
      <div className="flex-1 p-6">
        <StreamPlayer
          targetUserId={channelUser.id}
          username={channelUser.username}
          avatarUrl={channelUser.imageUrl ?? undefined}
          title={channelUser.stream.title}
          category={channelUser.stream.category}
          isLive={channelUser.stream.isLive}
          hlsUrl={hlsUrl}
          followersCount={channelUser._count.followedBy}
          initialIsFollowing={Boolean(existingFollow)}
          isOwnChannel={isOwnChannel}
        />
      </div>
      <LiveChat
        channelUsername={channelUser.username}
        currentUsername={currentUser?.username ?? null}
      />
    </main>
  );
}
