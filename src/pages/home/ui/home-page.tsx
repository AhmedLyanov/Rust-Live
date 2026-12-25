import { FeaturedStreams } from "@/src/widgets/featured-streams";
import { TopCategories } from "@/src/widgets/top-categories";

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col gap-8 bg-bg-canvas p-6">
      <FeaturedStreams />
      <TopCategories />
    </main>
  );
}
