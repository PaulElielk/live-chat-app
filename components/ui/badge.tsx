/**
 * ============================================================================
 * BADGE — Unread count indicator.
 * ============================================================================
 *
 * WHAT: A small pill-shaped badge displaying unread message count.
 *
 * WHY: Shows in the conversation list next to each chat. Caps at 99+ for readability.
 *
 * FUTURE: Count will be pushed from the server via WebSocket when a new message
 * arrives in a conversation the user hasn't opened yet.
 * ============================================================================
 */

import { cn } from "@/lib/utils";

interface BadgeProps {
  count: number;
  className?: string;
}

export default function Badge({ count, className }: BadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full",
        "bg-badge text-badge-text text-[11px] font-bold leading-none",
        "animate-bounce-in",
        className
      )}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
