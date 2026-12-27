"use client";

import Link from "next/link";
import { useState } from "react";
import { MoreVertical, Video } from "lucide-react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Button, Logo, SearchField, Typography } from "@/shared/ui";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 flex h-14 w-full items-center justify-between border-b border-border-subtle bg-bg-surface px-4">
      <div className="flex items-center gap-5">
        <Link href="/" className="shrink-0">
          <Logo variant="full" size="sm" />
        </Link>

        <nav className="hidden items-center gap-2 sm:flex">
          <Link
            href="/"
            className="rounded-control px-2.5 py-1.5 transition-colors hover:bg-bg-hover"
          >
            <Typography variant="label-lg" color="primary">
              Browse
            </Typography>
          </Link>

          <Button variant="ghost" size="icon" aria-label="More options">
            <MoreVertical className="h-icon-sm w-icon-sm text-icon-secondary" />
          </Button>
        </nav>
      </div>

      <div className="mx-4 flex flex-1 justify-center">
        <SearchField
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
          placeholder="Search"
          className="max-w-[400px]"
        />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="md">
              Log In
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="primary" size="md">
              Sign Up
            </Button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <Link href="/dashboard">
            <Button variant="secondary" size="sm">
              <Video className="h-icon-xs w-icon-xs text-icon-brand" />
              <span className="hidden sm:inline">Dashboard</span>
            </Button>
          </Link>

          <UserButton />
        </Show>
      </div>
    </header>
  );
}
