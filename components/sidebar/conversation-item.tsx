"use client";

/**
 * ============================================================================
 * CONVERSATION ITEM — A single row in the conversation list.
 * ============================================================================
 *
 * WHAT: Displays avatar, name, last message preview, timestamp, and unread badge
 * for one conversation.
 *
 * WHY: The primary interactive element in the sidebar. Each item represents a
 * conversation the user can click to open.
 *
 * VISUAL DETAILS:
 * - Pinned conversations show a pin icon
 * - Muted conversations show a muted bell icon
 * - Unread conversations show a badge and bolder text
 * - Active (selected) conversation has an accent background highlight
 *
 * FUTURE BACKEND INTEGRATION:
 * - Click triggers: setActiveConversation(conv.id) + fetch messages:
 *     GET /api/conversations/:id/messages
 * - Also marks conversation as read:
 *     POST /api/conversations/:id/read
 * - Real-time updates via WebSocket push the latest message into lastMessage.
 *
 * DATA FLOW:
 *   Conversation prop → render UI
 *   Click → onSelect(conversation.id) → parent changes active conversation
 * ============================================================================
 */

import Avatar from "@/components/ui/avatar";
import Badge from "@/components/ui/badge";
import { cn, formatTimestamp, getConversationName, getConversationAvatar, getOtherParticipant } from "@/lib/utils";
import type { Conversation } from "@/lib/types";
import { Pin, BellOff } from "lucide-react";

interface ConversationItemProps {
  conversation: Conversation;
  currentUserId: string;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export default function ConversationItem({
  conversation,
  currentUserId,
  isActive,
  onSelect,
}: ConversationItemProps) {
  const name = getConversationName(conversation, currentUserId);
  const avatar = getConversationAvatar(conversation, currentUserId);
  const otherUser = getOtherParticipant(conversation, currentUserId);

  // For DMs, show the other user's status; for groups, don't show status on avatar
  const status =
    conversation.type === "direct" ? otherUser?.status : undefined;

  const hasUnread = conversation.unreadCount > 0;

  return (
    <button
      onClick={() => onSelect(conversation.id)}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-3 rounded-xl",
        "text-left transition-all duration-[var(--duration-fast)] cursor-pointer",
        "focus-ring",
        isActive
          ? "bg-accent-muted border border-border-accent"
          : "hover:bg-bg-surface-hover border border-transparent"
      )}
    >
      {/* Avatar */}
      <Avatar src={avatar} name={name} size="md" status={status} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Top row: name + time */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={cn(
                "text-sm truncate",
                hasUnread ? "font-semibold text-text-primary" : "font-medium text-text-primary"
              )}
            >
              {name}
            </span>
            {conversation.isPinned && (
              <Pin className="w-3 h-3 text-text-muted shrink-0 rotate-45" />
            )}
            {conversation.isMuted && (
              <BellOff className="w-3 h-3 text-text-muted shrink-0" />
            )}
          </div>
          {conversation.lastMessage && (
            <span className={cn(
              "text-xs shrink-0",
              hasUnread ? "text-accent" : "text-text-muted"
            )}>
              {formatTimestamp(conversation.lastMessage.timestamp)}
            </span>
          )}
        </div>

        {/* Bottom row: last message preview + unread badge */}
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <p
            className={cn(
              "text-xs truncate",
              hasUnread ? "text-text-secondary" : "text-text-muted"
            )}
          >
            {conversation.lastMessage
              ? conversation.type === "group" &&
                conversation.lastMessage.senderId !== currentUserId
                ? `${conversation.participants.find(
                    (p) => p.id === conversation.lastMessage!.senderId
                  )?.name?.split(" ")[0] ?? "Someone"}: ${conversation.lastMessage.content}`
                : conversation.lastMessage.senderId === currentUserId
                ? `You: ${conversation.lastMessage.content}`
                : conversation.lastMessage.content
              : "No messages yet"}
          </p>
          <Badge count={conversation.unreadCount} />
        </div>
      </div>
    </button>
  );
}
