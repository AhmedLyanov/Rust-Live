import { db } from "@/shared/api/db";

export interface SidebarChannel {
  id: string;
  username: string;
  avatarUrl?: string;
  category: string;
  isLive: boolean;
}

export async function getRecommendedChannels(): Promise<SidebarChannel[]> {
  const users = await db.user.findMany({
    include: { stream: true },
    orderBy: [
      { stream: { isLive: "desc" } }, 
      { createdAt: "desc" },
    ],
    take: 15,
  });

  return users.map((user) => ({
    id: user.id,
    username: user.username,
    avatarUrl: user.imageUrl ?? undefined,
    category: user.stream?.category ?? "Just Chatting",
    isLive: user.stream?.isLive ?? false,
  }));
}
