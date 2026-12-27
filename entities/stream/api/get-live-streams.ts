import { db } from "@/shared/api/db";
import { Stream } from "../model/types";

export async function getLiveStreams(): Promise<Stream[]> {
  const streams = await db.stream.findMany({
    where: { isLive: true },
    include: { user: true },
    orderBy: { updatedAt: "desc" },
  });

  return streams.map((item) => ({
    id: item.id,
    username: item.user.username,
    avatarUrl: item.user.imageUrl ?? undefined,
    title: item.title,
    category: item.category,
    thumbnailUrl: item.thumbnailUrl ?? undefined,
    viewers: 1,
    tags: ["Rust Live"],
    isLive: item.isLive,
  }));
}
