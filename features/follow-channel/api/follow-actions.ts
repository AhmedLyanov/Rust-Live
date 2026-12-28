"use server";

import { revalidatePath } from "next/cache";
import { syncCurrentUser } from "@/entities/user/server";
import { db } from "@/shared/api/db";

export async function toggleFollow(targetUserId: string) {
  const currentUser = await syncCurrentUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  if (currentUser.id === targetUserId) {
    throw new Error("Cannot follow yourself");
  }

  const targetUser = await db.user.findUnique({
    where: { id: targetUserId },
  });

  if (!targetUser) {
    throw new Error("User not found");
  }

  const existingFollow = await db.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: currentUser.id,
        followingId: targetUser.id,
      },
    },
  });

  if (existingFollow) {
    await db.follow.delete({
      where: { id: existingFollow.id },
    });
    revalidatePath(`/${targetUser.username}`);
    revalidatePath("/");
    return { isFollowing: false };
  }

  await db.follow.create({
    data: {
      followerId: currentUser.id,
      followingId: targetUser.id,
    },
  });

  revalidatePath(`/${targetUser.username}`);
  revalidatePath("/");
  return { isFollowing: true };
}
