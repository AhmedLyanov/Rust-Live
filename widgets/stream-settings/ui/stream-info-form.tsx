"use client";

import { FormEvent, useState, useTransition } from "react";
import { Radio } from "lucide-react";
import { Button, Typography } from "@/shared/ui";
import { updateStreamSettings } from "@/features/stream-settings";

interface StreamInfoFormProps {
  username: string;
  title: string;
  category: string;
  onTitleChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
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

export function StreamInfoForm({
  username,
  title,
  category,
  onTitleChange,
  onCategoryChange,
}: StreamInfoFormProps) {
  const [savedNotice, setSavedNotice] = useState(false);
  const [isSaving, startSaveTransition] = useTransition();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    startSaveTransition(async () => {
      await updateStreamSettings({ title, category });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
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
          onChange={(e) => onTitleChange(e.target.value)}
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
          onChange={(e) => onCategoryChange(e.target.value)}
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
  );
}
