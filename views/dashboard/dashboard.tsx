import { redirect } from "next/navigation";
import { getCurrentUser } from "@/entities/user/server";
import { StreamSettings } from "@/widgets/stream-settings";

export async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user || !user.stream) {
    redirect("/");
  }

  return (
    <main className="flex-1 bg-bg-canvas p-6">
      <div className="mx-auto max-w-6xl">
        <StreamSettings
          username={user.username}
          avatarUrl={user.imageUrl ?? undefined}
          initialTitle={user.stream.title}
          initialCategory={user.stream.category}
          initialStreamKey={user.stream.streamKey}
          initialThumbnailUrl={user.stream.thumbnailUrl}
          isLive={user.stream.isLive}
        />
      </div>
    </main>
  );
}
