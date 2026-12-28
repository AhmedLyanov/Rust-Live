import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/shared/api/db";

export async function POST(req: NextRequest) {
  try {
    const event = await verifyWebhook(req);

    if (event.type === "user.created") {
      const clerkId = event.data.id;
      const email = event.data.email_addresses?.[0]?.email_address;
      const username =
        event.data.username ||
        email?.split("@")[0] ||
        `user_${clerkId.slice(-6)}`;

      await db.user.upsert({
        where: { clerkId },
        create: {
          clerkId,
          username,
          imageUrl: event.data.image_url,
          stream: {
            create: {
              title: `${username}'s stream`,
            },
          },
        },
        update: {
          username,
          imageUrl: event.data.image_url,
        },
      });
    }

    if (event.type === "user.updated") {
      await db.user.updateMany({
        where: { clerkId: event.data.id },
        data: {
          ...(event.data.username ? { username: event.data.username } : {}),
          imageUrl: event.data.image_url,
        },
      });
    }

    if (event.type === "user.deleted" && event.data.id) {
      await db.user.deleteMany({
        where: { clerkId: event.data.id },
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Clerk webhook error:", err);
    return NextResponse.json(
      { error: "Webhook verification failed" },
      { status: 400 },
    );
  }
}
