import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/entities/user/server";
import { db } from "@/shared/api/db";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4 МБ

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !user.stream) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const fileType = req.headers.get("x-file-type") || "";
    const ext = ALLOWED_TYPES[fileType];

    if (!ext) {
      return NextResponse.json(
        { error: "Only JPG, PNG, and WEBP images are allowed" },
        { status: 400 },
      );
    }

    const arrayBuffer = await req.arrayBuffer();

    if (arrayBuffer.byteLength === 0) {
      return NextResponse.json({ error: "Empty file" }, { status: 400 });
    }

    if (arrayBuffer.byteLength > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size must be under 4MB" },
        { status: 400 },
      );
    }

    const fileName = `${user.id}-${Date.now()}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "thumbnails");

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, fileName), Buffer.from(arrayBuffer));

    const thumbnailUrl = `/thumbnails/${fileName}`;

    await db.stream.update({
      where: { id: user.stream.id },
      data: { thumbnailUrl },
    });

    return NextResponse.json({ ok: true, thumbnailUrl });
  } catch (err) {
    console.error("Thumbnail upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const user = await getCurrentUser();
    if (!user || !user.stream) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.stream.update({
      where: { id: user.stream.id },
      data: { thumbnailUrl: null },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Reset failed" }, { status: 500 });
  }
}
