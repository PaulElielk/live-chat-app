/**
 * ============================================================================
 * UTILS — Helper functions for the messenger app.
 * ============================================================================
 *
 * WHAT: Pure utility functions used across the app for formatting, data
 * transformation, and class name management.
 *
 * WHY SEPARATE:
 * - Pure functions with no side effects — easy to test and reuse.
 * - When the backend is added, these stay unchanged — they operate on the
 *   same types regardless of where the data comes from.
 *
 * FUTURE:
 * - `formatTimestamp` may need timezone-aware formatting from user settings.
 * - `groupMessagesByDate` may move server-side for performance on large histories.
 * ============================================================================
 */

import type { Conversation, Message, User } from "./types";

// ─── Class Name Utility ─────────────────────────────────────────────────────
/**
 * Merges class names, filtering out falsy values.
 * A lightweight alternative to `clsx` + `tailwind-merge`.
 *
 * Usage: cn('base-class', condition && 'conditional-class', 'another-class')
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ─── Timestamp Formatting ───────────────────────────────────────────────────
/**
 * Formats an ISO timestamp into a human-readable relative time.
 * Used in conversation list ("2m ago") and message bubbles ("3:42 PM").
 *
 * In production, consider using a library like `date-fns` or `dayjs` for
 * locale-aware formatting and timezone handling.
 */
export function formatTimestamp(
  isoString: string,
  style: "relative" | "time" | "date" = "relative"
): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (style === "time") {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  if (style === "date") {
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) {
      return date.toLocaleDateString("en-US", { weekday: "long" });
    }
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  }

  // Relative formatting
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) {
    return date.toLocaleDateString("en-US", { weekday: "short" });
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// ─── Conversation Helpers ───────────────────────────────────────────────────
/**
 * For DM conversations, derives the display name from the other participant.
 * For group chats, uses the conversation's explicit name.
 *
 * `currentUserId` is needed to exclude the current user from the name derivation.
 * In production, this comes from the auth session.
 */
export function getConversationName(
  conversation: Conversation,
  currentUserId: string
): string {
  if (conversation.type === "group" && conversation.name) {
    return conversation.name;
  }

  const otherParticipant = conversation.participants.find(
    (p) => p.id !== currentUserId
  );
  return otherParticipant?.name ?? "Unknown";
}

/**
 * For DM conversations, returns the other participant's avatar.
 * For group chats, returns the group avatar or a fallback.
 */
export function getConversationAvatar(
  conversation: Conversation,
  currentUserId: string
): string {
  if (conversation.type === "group" && conversation.avatar) {
    return conversation.avatar;
  }

  const otherParticipant = conversation.participants.find(
    (p) => p.id !== currentUserId
  );
  return otherParticipant?.avatar ?? "";
}

/**
 * Returns the other participant in a DM conversation.
 * Returns undefined for group chats.
 */
export function getOtherParticipant(
  conversation: Conversation,
  currentUserId: string
): User | undefined {
  if (conversation.type === "group") return undefined;
  return conversation.participants.find((p) => p.id !== currentUserId);
}

// ─── Message Grouping ───────────────────────────────────────────────────────
/**
 * Groups messages by date for rendering date separators in the message list.
 *
 * Returns an array of { date: string, messages: Message[] } objects, where
 * `date` is a human-readable label ("Today", "Yesterday", "Mon Jan 5").
 *
 * This runs client-side currently. In production with large message histories,
 * pagination would make this applied per-page.
 */
export function groupMessagesByDate(
  messages: Message[]
): { date: string; messages: Message[] }[] {
  const groups: Map<string, Message[]> = new Map();

  for (const message of messages) {
    const dateKey = formatTimestamp(message.timestamp, "date");
    const existing = groups.get(dateKey);
    if (existing) {
      existing.push(message);
    } else {
      groups.set(dateKey, [message]);
    }
  }

  return Array.from(groups.entries()).map(([date, msgs]) => ({
    date,
    messages: msgs,
  }));
}

/**
 * Generates a unique ID. Used for creating new mock messages.
 * In production, the server generates IDs.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
