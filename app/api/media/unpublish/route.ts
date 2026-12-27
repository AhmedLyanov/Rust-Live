import { NextRequest, NextResponse } from "next/server";
import { db } from "@/shared/api/db";

export async function POST(req: NextRequest) {
  try {
    const { streamKey } = await req.json();

    if (!streamKey) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    await db.stream.updateMany({
      where: { streamKey },
      data: { isLive: false },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
