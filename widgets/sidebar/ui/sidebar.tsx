import { getFollowedChannels } from "@/entities/user";
import { SidebarClient } from "./sidebar-client";

export async function Sidebar() {
  const channels = await getFollowedChannels();

  return <SidebarClient channels={channels} />;
}
