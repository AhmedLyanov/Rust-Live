"use client";

import { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Trash2 } from "lucide-react";
import { Button, Typography } from "@/shared/ui";

interface ThumbnailCardProps {
  thumbnailUrl: string | null;
  onThumbnailChange: (url: string | null) => void;
}

export function ThumbnailCard({
  thumbnailUrl,
  onThumbnailChange,
}: ThumbnailCardProps) {
  const router = useRouter();
  const [thumbnailError, setThumbnailError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setThumbnailError(null);
    setIsUploading(true);

    try {
      const res = await fetch("/api/stream/thumbnail", {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "x-file-type": file.type,
        },
        body: file,
      });
      const data = await res.json();

      if (!res.ok) {
        setThumbnailError(data.error || "Failed to upload image");
        return;
      }

      onThumbnailChange(data.thumbnailUrl);
      router.refresh();
    } catch {
      setThumbnailError("Network error while uploading image");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleRemove = async () => {
    setThumbnailError(null);
    setIsUploading(true);

    try {
      const res = await fetch("/api/stream/thumbnail", { method: "DELETE" });
      if (res.ok) {
        onThumbnailChange(null);
        router.refresh();
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border-default bg-bg-surface p-6">
      <div className="flex items-center gap-2.5">
        <ImagePlus className="h-icon-md w-icon-md text-icon-brand" />
        <div>
          <Typography variant="heading-xs" color="primary">
            Stream Thumbnail
          </Typography>
          <Typography variant="caption" color="tertiary" className="block">
            Custom 16:9 cover image (JPG, PNG, WEBP up to 4MB). Defaults to live OBS preview if empty.
          </Typography>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-control border border-border-subtle bg-bg-surface-sunken">
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt="Stream thumbnail"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-4 text-center">
              <Typography variant="caption" color="tertiary">
                Auto-generated from OBS stream
              </Typography>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label
            className={`inline-flex h-control-md cursor-pointer items-center justify-center gap-2 rounded-control bg-bg-brand px-4 text-xs font-semibold text-fg-on-brand transition-colors hover:bg-bg-brand-hover ${
              isUploading ? "pointer-events-none opacity-60" : ""
            }`}
          >
            <ImagePlus className="h-icon-xs w-icon-xs" />
            <span>{isUploading ? "Uploading..." : "Upload Image"}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={isUploading}
              onChange={handleUpload}
              className="hidden"
            />
          </label>

          {thumbnailUrl && (
            <Button
              type="button"
              variant="secondary"
              size="md"
              disabled={isUploading}
              onClick={handleRemove}
            >
              <Trash2 className="h-icon-xs w-icon-xs" />
              <span>Reset to Auto</span>
            </Button>
          )}
        </div>
      </div>

      {thumbnailError && (
        <Typography variant="caption" color="danger">
          {thumbnailError}
        </Typography>
      )}
    </section>
  );
}
