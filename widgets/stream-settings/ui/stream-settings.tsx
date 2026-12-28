"use client";

import { FormEvent, useState, useTransition } from "react";
import { Check, Copy, Eye, EyeOff, KeyRound, Radio, RefreshCw } from "lucide-react";
import { Badge, Button, Typography } from "@/shared/ui";
import {
  generateStreamKey,
  updateStreamSettings,
} from "@/features/stream-settings";

interface StreamSettingsProps {
  username: string;
  initialTitle: string;
  initialCategory: string;
  initialStreamKey: string | null;
  isLive: boolean;
}

const CATEGORIES = [
  "Just Chatting",
  "Live Coding",
  "Call of Duty: Warzone",
  "Counter-Strike 2",
  "Dota 2",
  "Grand Theft Auto V",
  "Live Music",
];

const SERVER_URL = "rtmp://localhost:1935/live";

export function StreamSettings({
  username,
  initialTitle,
  initialCategory,
  initialStreamKey,
  isLive,
}: StreamSettingsProps) {
  const [title, setTitle] = useState(initialTitle);
  const [category, setCategory] = useState(initialCategory);
  const [streamKey, setStreamKey] = useState<string | null>(initialStreamKey);

  const [showKey, setShowKey] = useState(false);
  const [copiedField, setCopiedField] = useState<"url" | "key" | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const [isSaving, startSaveTransition] = useTransition();
  const [isGenerating, startGenerateTransition] = useTransition();

  const handleCopy = async (text: string, field: "url" | "key") => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveInfo = (e: FormEvent) => {
    e.preventDefault();
    startSaveTransition(async () => {
      await updateStreamSettings({ title, category });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    });
  };

  const handleGenerateKey = () => {
    startGenerateTransition(async () => {
      const key = await generateStreamKey();
      setStreamKey(key);
      setShowKey(true);
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      {/* Заголовок кабинета */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <Typography variant="heading-lg" color="primary">
            Creator Dashboard
          </Typography>
          <Typography variant="body-sm" color="secondary" className="mt-1 block">
            Manage your stream details and OBS Studio connection keys
          </Typography>
        </div>

        <Badge variant={isLive ? "live" : "neutral"} size="md">
          {isLive ? "LIVE NOW" : "OFFLINE"}
        </Badge>
      </div>

      {/* Карточка 1: Подключение OBS Studio (Server URL + Stream Key) */}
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

        {/* Поле 1: Server URL */}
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

        {/* Поле 2: Stream Key */}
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

      {/* Карточка 2: Информация о трансляции */}
      <form
        onSubmit={handleSaveInfo}
        className="flex flex-col gap-5 rounded-card border border-border-default bg-bg-surface p-6"
      >
        <div className="flex items-center gap-2.5">
          <Radio className="h-icon-md w-icon-md text-icon-brand" />
          <div>
            <Typography variant="heading-xs" color="primary">
              Stream Info
            </Typography>
            <Typography variant="caption" color="tertiary" className="block">
              Visible on your channel page (/{username}) and in Browse
            </Typography>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Typography variant="label-md" color="secondary">
            Stream Title
          </Typography>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder="Enter your broadcast title..."
            className="h-control-md w-full rounded-input border border-border-input bg-bg-input px-3 text-sm text-fg-primary placeholder:text-fg-placeholder focus:border-border-focus focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Typography variant="label-md" color="secondary">
            Category
          </Typography>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            list="stream-categories"
            className="h-control-md w-full rounded-input border border-border-input bg-bg-input px-3 text-sm text-fg-primary focus:border-border-focus focus:outline-none"
          />
          <datalist id="stream-categories">
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </datalist>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          {savedNotice && (
            <Typography variant="caption" color="success">
              Changes saved to Supabase!
            </Typography>
          )}
          <Button type="submit" variant="primary" size="md" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
