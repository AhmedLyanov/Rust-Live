import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/shared/api/db";

export async function syncCurrentUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const username =
    clerkUser.username ||
    clerkUser.emailAddresses[0]?.emailAddress.split("@")[0] ||
    `user_${clerkUser.id.slice(-6)}`;

  const existingUser = await db.user.findUnique({
    where: { clerkId: clerkUser.id },
    include: { stream: true },
  });

  if (existingUser) {
    return await db.user.update({
      where: { clerkId: clerkUser.id },
      data: {
        imageUrl: clerkUser.imageUrl,
      },
      include: { stream: true },
    });
  }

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
