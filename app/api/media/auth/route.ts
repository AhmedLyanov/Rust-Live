import { NextRequest, NextResponse } from "next/server";
import { db } from "@/shared/api/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, path, password, query } = body;

    const rawPath: string = path || "";
    const streamKey = rawPath.startsWith("live/")
      ? rawPath.replace("live/", "")
      : password || new URLSearchParams(query || "").get("key");

    if (action === "read") {
      return NextResponse.json({ ok: true });
    }

    if (!streamKey) {
      return NextResponse.json({ error: "Missing stream key" }, { status: 401 });
    }

    const stream = await db.stream.findUnique({
      where: { streamKey },
      include: { user: true },
    });

    if (!stream) {
      return NextResponse.json({ error: "Invalid stream key" }, { status: 401 });
    }

    if (action === "publish") {
      const hasCustomThumbnail = stream.thumbnailUrl?.startsWith("/thumbnails/");

      await db.stream.update({
        where: { id: stream.id },
        data: {
          isLive: true,
          ...(!hasCustomThumbnail
            ? { thumbnailUrl: `/previews/${streamKey}.jpg` }
            : {}),
        },
      });
    }

    return NextResponse.json({ ok: true, username: stream.user.username });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
