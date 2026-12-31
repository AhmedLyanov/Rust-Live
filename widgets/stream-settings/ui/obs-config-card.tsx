"use client";

import { useState, useTransition } from "react";
import { Check, Copy, Eye, EyeOff, KeyRound, RefreshCw } from "lucide-react";
import { Button, Typography } from "@/shared/ui";
import { generateStreamKey } from "@/features/stream-settings";

interface ObsConfigCardProps {
  initialStreamKey: string | null;
}

const SERVER_URL =
  process.env.NEXT_PUBLIC_RTMP_URL || "rtmp://localhost:1935/live";

export function ObsConfigCard({ initialStreamKey }: ObsConfigCardProps) {
  const [streamKey, setStreamKey] = useState<string | null>(initialStreamKey);
  const [showKey, setShowKey] = useState(false);
  const [copiedField, setCopiedField] = useState<"url" | "key" | null>(null);
  const [isGenerating, startGenerateTransition] = useTransition();

  const handleCopy = async (text: string, field: "url" | "key") => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleGenerateKey = () => {
    startGenerateTransition(async () => {
      const key = await generateStreamKey();
      setStreamKey(key);
      setShowKey(true);
    });
  };

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border-default bg-bg-surface p-6">
      <div className="flex items-center gap-2.5">
        <KeyRound className="h-icon-md w-icon-md text-icon-brand" />
        <div>
          <Typography variant="heading-xs" color="primary">
            OBS Studio Configuration
          </Typography>
          <Typography variant="caption" color="tertiary" className="block">
            Paste these credentials into OBS → Settings → Stream
          </Typography>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Typography variant="label-md" color="secondary">
          Server URL
        </Typography>
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={SERVER_URL}
            className="h-control-md flex-1 rounded-input border border-border-input bg-bg-input px-3 font-mono text-xs text-fg-secondary focus:outline-none"
          />
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => handleCopy(SERVER_URL, "url")}
          >
            {copiedField === "url" ? (
              <>
                <Check className="h-icon-xs w-icon-xs text-fg-success" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-icon-xs w-icon-xs" />
                <span>Copy</span>
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Typography variant="label-md" color="secondary">
            Stream Key
          </Typography>
          <Typography variant="caption" color="danger">
            Never share your stream key publicly
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex flex-1 items-center">
            <input
              type={showKey ? "text" : "password"}
              readOnly
              value={streamKey ?? ""}
              placeholder="No key generated yet"
              className="h-control-md w-full rounded-input border border-border-input bg-bg-input pr-10 pl-3 font-mono text-xs text-fg-primary placeholder:text-fg-placeholder focus:outline-none"
            />
            {streamKey && (
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? "Hide stream key" : "Show stream key"}
                className="absolute right-2.5 cursor-pointer text-icon-secondary hover:text-icon-primary"
              >
                {showKey ? (
                  <EyeOff className="h-icon-sm w-icon-sm" />
                ) : (
                  <Eye className="h-icon-sm w-icon-sm" />
                )}
              </button>
            )}
          </div>

          {streamKey && (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => handleCopy(streamKey, "key")}
            >
              {copiedField === "key" ? (
                <>
                  <Check className="h-icon-xs w-icon-xs text-fg-success" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-icon-xs w-icon-xs" />
                  <span>Copy</span>
                </>
              )}
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={isGenerating}
            onClick={handleGenerateKey}
          >
            <RefreshCw
              className={`h-icon-xs w-icon-xs ${isGenerating ? "animate-spin" : ""}`}
            />
            <span>{streamKey ? "Reset Key" : "Generate Key"}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
