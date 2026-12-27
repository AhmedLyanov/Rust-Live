import { getRecommendedChannels } from "@/entities/user";
import { SidebarClient } from "./sidebar-client";

export async function Sidebar() {
  const channels = await getRecommendedChannels();

  return <SidebarClient channels={channels} />;
}
