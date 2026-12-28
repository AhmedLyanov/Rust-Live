"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { Award, Send, Users } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { Button, Typography } from "@/shared/ui";

interface ChatMessage {
  id: string;
  author: string;
  colorClass: string;
  badge?: string;
  text: string;
}

interface LiveChatProps {
  channelUsername: string;
  currentUsername: string | null;
}

const USER_COLORS = [
  "text-fg-brand",
  "text-fg-info",
  "text-fg-accent",
  "text-fg-success",
  "text-fg-warning",
];

export function LiveChat({ channelUsername, currentUsername }: LiveChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      author: "RustBot",
      colorClass: "text-fg-brand",
      badge: "BOT",
      text: `Welcome to ${channelUsername}'s chat room!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [onlineCount, setOnlineCount] = useState(1);
  const socketRef = useRef<Socket | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const userColor = currentUsername
    ? USER_COLORS[currentUsername.length % USER_COLORS.length]
    : "text-fg-brand";

  useEffect(() => {
    const chatUrl = process.env.NEXT_PUBLIC_CHAT_URL || "http://localhost:4000";
    const socket = io(chatUrl);
    socketRef.current = socket;

    socket.on("connect", () => {
      socket.emit("join_room", channelUsername);
    });

    socket.on("receive_message", (newMsg: ChatMessage) => {
      setMessages((prev) => [...prev, newMsg]);
    });

    socket.on("viewers_update", (count: number) => {
      setOnlineCount(count);
    });

    return () => {
      socket.disconnect();
    };
  }, [channelUsername]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || !currentUsername || !socketRef.current) return;

    const isBroadcaster = currentUsername === channelUsername;

    socketRef.current.emit("send_message", {
      channel: channelUsername,
      message: {
        author: currentUsername,
        colorClass: userColor,
        badge: isBroadcaster ? "HOST" : undefined,
        text: trimmed,
      },
    });

    setInput("");
  };

  return (
    <aside className="flex h-[500px] w-full shrink-0 flex-col border-t border-border-subtle bg-bg-surface lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:w-80 lg:border-t-0 lg:border-l">
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-border-subtle px-4">
        <Typography variant="overline" color="primary">
          Stream Chat
        </Typography>
        <div className="flex items-center gap-1.5 text-fg-secondary">
          <Users className="h-icon-sm w-icon-sm text-icon-secondary" />
          <Typography variant="caption" color="secondary">
            {onlineCount}
          </Typography>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-border-subtle bg-bg-surface-sunken px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Award className="h-icon-sm w-icon-sm text-icon-warning" />
          <Typography variant="caption" color="secondary">
            Live Room
          </Typography>
        </div>
        <Typography variant="label-sm" color="brand">
          #{channelUsername}
        </Typography>
      </div>


      <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div key={msg.id} className="text-xs leading-relaxed break-words">
            {msg.badge && (
              <span className="mr-1.5 inline-block rounded-badge border border-border-default bg-bg-surface-raised px-1 py-0.5 text-[10px] font-bold text-fg-secondary">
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

      {currentUsername ? (
        <form
          onSubmit={handleSend}
          className="flex flex-col gap-2 border-t border-border-subtle p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Send a message..."
            maxLength={300}
            className="h-control-md w-full rounded-input border border-border-input bg-bg-input px-3 text-xs text-fg-primary placeholder:text-fg-placeholder focus:border-border-focus focus:outline-none"
          />
          <div className="flex items-center justify-between">
            <Typography variant="caption" color="tertiary">
              Chatting as {currentUsername}
            </Typography>
            <Button type="submit" variant="primary" size="sm">
              <Send className="h-icon-xs w-icon-xs" />
              <span>Chat</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col items-center gap-2 border-t border-border-subtle p-4 text-center">
          <Typography variant="caption" color="secondary">
            Log in to join the live chat
          </Typography>
          <SignInButton mode="modal">
            <Button variant="primary" size="sm" className="w-full">
              Log In to Chat
            </Button>
          </SignInButton>
        </div>
      )}
    </aside>
  );
}
