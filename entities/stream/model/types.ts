export interface Stream {
  id: string;
  username: string;
  avatarUrl?: string;
  title: string;
  category: string;
  thumbnailUrl?: string;
  viewers: number;
  tags: string[];
  isLive: boolean;
}
