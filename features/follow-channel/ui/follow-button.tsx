"use client";

import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { SignInButton, useAuth } from "@clerk/nextjs";
import { Button } from "@/shared/ui";
import { toggleFollow } from "../api/follow-actions";

interface FollowButtonProps {
  targetUserId: string;
  initialIsFollowing: boolean;
  isOwnChannel: boolean;
}

export function FollowButton({
  targetUserId,
  initialIsFollowing,
  isOwnChannel,
}: FollowButtonProps) {
  const { isSignedIn } = useAuth();
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isPending, startTransition] = useTransition();

  if (isOwnChannel) {
    return null;
  }


  if (!isSignedIn) {
    return (
      <SignInButton mode="modal">
        <Button variant="primary" size="md">
          <Heart className="h-icon-sm w-icon-sm" />
          <span>Follow</span>
        </Button>
      </SignInButton>
    );
  }

  const handleClick = () => {
    setIsFollowing((prev) => !prev);

    startTransition(async () => {
      try {
        const res = await toggleFollow(targetUserId);
        setIsFollowing(res.isFollowing);
      } catch {
        setIsFollowing((prev) => !prev);
      }
    });
  };

  return (
    <Button
      variant={isFollowing ? "secondary" : "primary"}
      size="md"
      disabled={isPending}
      onClick={handleClick}
    >
      <Heart
        className={`h-icon-sm w-icon-sm ${
          isFollowing ? "fill-current text-fg-brand" : ""
        }`}
      />
      <span>{isFollowing ? "Following" : "Follow"}</span>
    </Button>
  );
}
