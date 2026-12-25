import { FeaturedStreams } from "@/src/widgets/featured-streams";

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col gap-8 bg-bg-canvas p-6">
      <FeaturedStreams />
    </main>
  );
}
