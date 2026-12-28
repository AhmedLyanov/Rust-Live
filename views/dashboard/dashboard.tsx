import { redirect } from "next/navigation";
import { syncCurrentUser } from "@/entities/user/server";
import { StreamSettings } from "@/widgets/stream-settings";

export async function DashboardPage() {
  const user = await syncCurrentUser();

  if (!user || !user.stream) {
    redirect("/");
  }

  return (
    <main className="flex-1 bg-bg-canvas p-6">
      <StreamSettings
        username={user.username}
        initialTitle={user.stream.title}
        initialCategory={user.stream.category}
        initialStreamKey={user.stream.streamKey}
        isLive={user.stream.isLive}
      />
    </main>
  );
}
