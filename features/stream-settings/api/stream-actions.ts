"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { syncCurrentUser } from "@/entities/user/server";
import { db } from "@/shared/api/db";

export async function updateStreamSettings(data: {
  title: string;
  category: string;
}) {
  const user = await syncCurrentUser();
  if (!user || !user.stream) {
    throw new Error("Unauthorized");
  }

  const updatedStream = await db.stream.update({
    where: { userId: user.id },
    data: {
      title: data.title.trim() || `${user.username}'s stream`,
      category: data.category.trim() || "Just Chatting",
    },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/${user.username}`);
  return updatedStream;
}

export async function generateStreamKey() {
  const user = await syncCurrentUser();
  if (!user || !user.stream) {
    throw new Error("Unauthorized");
  }

  const newKey = `rl_live_${crypto.randomBytes(16).toString("hex")}`;

  const updatedStream = await db.stream.update({
    where: { userId: user.id },
    data: {
      streamKey: newKey,
    },
  });

  revalidatePath("/dashboard");
  return updatedStream.streamKey;
}
