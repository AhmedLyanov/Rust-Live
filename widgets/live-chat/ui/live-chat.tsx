"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Award, Send } from "lucide-react";
import { Button, Typography } from "@/shared/ui";

interface ChatMessage {
  id: string;
  author: string;
  colorClass: string;
  badge?: string;
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "1", author: "NightBot", colorClass: "text-fg-brand", badge: "MOD", text: "Welcome to Rust Live chat! Be respectful." },
  { id: "2", author: "kairo_dev", colorClass: "text-fg-info", text: "Yo! Stream quality looks super crisp today 🔥" },
  { id: "3", author: "velvet_fox", colorClass: "text-fg-accent", badge: "VIP", text: "What bitrate are you running in OBS?" },
  { id: "4", author: "tankist_99", colorClass: "text-fg-success", text: "Let's gooo!! Ranked grind starts now" },
  { id: "5", author: "mira_code", colorClass: "text-fg-warning", text: "Greetings from Moscow!" },
];

const FAKE_MESSAGES_POOL: Omit<ChatMessage, "id">[] = [
  { author: "nightowl_dev", colorClass: "text-fg-info", text: "The new UI looks sick! 🔥" },
  { author: "pixelmancer", colorClass: "text-fg-accent", badge: "VIP", text: "GG WP!" },
  { author: "lofi_kat", colorClass: "text-fg-warning", text: "Can you play some chill beats later?" },
  { author: "cs2_pro_clutch", colorClass: "text-fg-success", badge: "SUB", text: "Clutch or kick!" },
  { author: "artbyvera", colorClass: "text-fg-tertiary", text: "Love the lighting on stream" },
  { author: "rust_live_official", colorClass: "text-fg-brand", badge: "MOD", text: "Remember to follow the channel!" },
  { author: "kairo_dev", colorClass: "text-fg-info", text: "How long have you been streaming?" },
  { author: "velvet_fox", colorClass: "text-fg-accent", badge: "VIP", text: "Audio is crystal clear today 🎧" },
  { author: "tankist_99", colorClass: "text-fg-success", text: "Top 100 incoming!" },
  { author: "mira_code", colorClass: "text-fg-warning", text: "Привет всем из Питера!" },
  { author: "speedrun_sam", colorClass: "text-fg-info", text: "No hit run? That's crazy" },
  { author: "dev_mariya", colorClass: "text-fg-accent", text: "Rust + WASM — ждём демо!" },
];

export function LiveChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const poolIndexRef = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Имитация постепенного появления новых комментариев
  useEffect(() => {
    const interval = setInterval(() => {
      const next = FAKE_MESSAGES_POOL[poolIndexRef.current % FAKE_MESSAGES_POOL.length];
      poolIndexRef.current += 1;

      setMessages((prev) => [
        ...prev,
        {
          ...next,
          id: `${Date.now()}-${poolIndexRef.current}`,
        },
      ]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        author: "You (Guest)",
        colorClass: "text-fg-brand",
        text: trimmed,
      },
    ]);
    setInput("");
  };

  return (
    <aside className="flex h-[500px] w-full shrink-0 flex-col border-t border-border-subtle bg-bg-surface lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:w-80 lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between border-b border-border-subtle bg-bg-surface-sunken px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Award className="h-icon-sm w-icon-sm text-icon-warning" />
          <Typography variant="caption" color="secondary">
            Top Supporters
          </Typography>
        </div>
        <Typography variant="label-sm" color="brand">
          #1 kairo_dev
        </Typography>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div key={msg.id} className="text-xs leading-relaxed break-words">
            {msg.badge && (
              <span className="mr-1.5 inline-block rounded-badge bg-bg-surface-raised px-1 py-0.5 text-[10px] font-bold text-fg-secondary border border-border-default">
                {msg.badge}
              </span>
            )}
            <span className={`font-semibold ${msg.colorClass}`}>
              {msg.author}:{" "}
            </span>
            <span className="text-fg-primary">{msg.text}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="flex flex-col gap-2 border-t border-border-subtle p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Send a message..."
          className="h-control-md w-full rounded-input border border-border-input bg-bg-input px-3 text-xs text-fg-primary placeholder:text-fg-placeholder focus:border-border-focus focus:outline-none"
        />
        <div className="flex items-center justify-between">
          <Typography variant="caption" color="tertiary">
            Slow mode off
          </Typography>
          <Button type="submit" variant="primary" size="sm">
            <Send className="h-icon-xs w-icon-xs" />
            <span>Chat</span>
          </Button>
        </div>
      </form>
    </aside>
  );
}