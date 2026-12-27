import { Typography } from "@/shared/ui";
import { getLiveStreams } from "@/entities/stream";
import { FeaturedStreamsList } from "./featured-streams-list";

export async function FeaturedStreams() {
  const streams = await getLiveStreams();

  return (
    <section className="flex flex-col gap-4">
      <Typography variant="heading-md" color="primary">
        Featured Streams
      </Typography>
      <FeaturedStreamsList streams={streams} />
    </section>
  );
}
