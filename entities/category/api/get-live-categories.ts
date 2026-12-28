import { db } from "@/shared/api/db";
import type { Category } from "../model/types";

function createSlug(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "category";
}

export async function getLiveCategories(): Promise<Category[]> {
  const streams = await db.stream.findMany({
    where: { isLive: true },
    select: {
      category: true,
      thumbnailUrl: true,
    },
  });

  const grouped = new Map<
    string,
    { title: string; viewers: number; coverUrl?: string }
  >();

  for (const stream of streams) {
    const title = stream.category.trim();
    if (!title) continue;

    const existing = grouped.get(title);
    if (existing) {
      existing.viewers += 1;
      if (!existing.coverUrl && stream.thumbnailUrl) {
        existing.coverUrl = stream.thumbnailUrl;
      }
    } else {
      grouped.set(title, {
        title,
        viewers: 1,
        coverUrl: stream.thumbnailUrl ?? undefined,
      });
    }
  }

  return [...grouped.entries()]
    .map(([id, category]) => ({
      id,
      slug: createSlug(category.title),
      title: category.title,
      coverUrl: category.coverUrl,
      viewers: category.viewers,
      tag: "Live",
    }))
    .sort((a, b) => b.viewers - a.viewers);
}
