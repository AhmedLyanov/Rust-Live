import Link from "next/link";
import { Radio } from "lucide-react";
import { Button, Typography } from "@/src/shared/ui";

export function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-bg-canvas p-6 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-surface border border-border-default bg-bg-surface">
        <Radio className="h-icon-xl w-icon-xl text-icon-brand" />
      </div>

      <Typography variant="overline" color="brand" className="mb-2 block">
        Error 404
      </Typography>

      <Typography variant="heading-xl" color="primary" className="mb-2">
        Signal lost — page not found
      </Typography>

      <Typography
        variant="body-md"
        color="secondary"
        className="mb-6 max-w-md"
      >
        The channel or broadcast you are looking for doesn&apos;t exist, was
        removed, or the link is broken.
      </Typography>

      <Link href="/">
        <Button variant="primary" size="md">
          Back to Browse
        </Button>
      </Link>
    </main>
  );
}
