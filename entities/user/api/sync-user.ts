import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/shared/api/db";

export async function getCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const existingUser = await db.user.findUnique({
    where: { clerkId: userId },
    include: { stream: true },
  });

  if (existingUser) {
    return existingUser;
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const username =
    clerkUser.username ||
    clerkUser.emailAddresses[0]?.emailAddress.split("@")[0] ||
    `user_${clerkUser.id.slice(-6)}`;

  return await db.user.create({
    data: {
      clerkId: clerkUser.id,
      username,
      imageUrl: clerkUser.imageUrl,
      stream: {
        create: {
          title: `${username}'s stream`,
        },
      },
    },
    include: { stream: true },
  });
}

export const syncCurrentUser = getCurrentUser;
