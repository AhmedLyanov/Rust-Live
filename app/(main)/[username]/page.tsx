import type { Metadata } from "next";
import { ChannelPage } from "@/pages/channel";

interface PageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { username } = await params;
  return {
    title: username,
  };
}

export default async function Page({ params }: PageProps) {
  const { username } = await params;
  return <ChannelPage username={username} />;
}
