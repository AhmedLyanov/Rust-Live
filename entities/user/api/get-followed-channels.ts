import { db } from "@/shared/api/db";
import { syncCurrentUser } from "./sync-user";
import type { SidebarChannel } from "./get-recommended-channels";

export async function getFollowedChannels(): Promise<SidebarChannel[]> {
  const currentUser = await syncCurrentUser();

  if (!currentUser) {
    return [];
  }

  const follows = await db.follow.findMany({
    where: { followerId: currentUser.id },
    include: {
      following: {
        include: { stream: true },
      },
    },
    orderBy: [
      { following: { stream: { isLive: "desc" } } },
      { createdAt: "desc" },
    ],
  });

  return follows.map((item) => ({
    id: item.following.id,
    username: item.following.username,
    avatarUrl: item.following.imageUrl ?? undefined,
    category: item.following.stream?.category ?? "Just Chatting",
    isLive: item.following.stream?.isLive ?? false,
  }));
}
